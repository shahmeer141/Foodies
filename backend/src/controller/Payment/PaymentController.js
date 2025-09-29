const moment = require("moment");
const ENV = require("../../Helper/ENV/environment");
const DB = require("../../dbConfig/schema/schema");
const { default: Stripe } = require("stripe");

const PaymentController = {
  async createIntent(req, res) {
    try {
      const { user } = req;

      if (!user || user.role !== "Customer") {
        return res.errorResponse(
          true,
          "Please login as a customer to make payment"
        );
      }

      const { restaurantId, amount, currency } = req.body;

      const restaurant = await DB.User.findById(restaurantId);
      if (!restaurant)
        return res.status(404).json({ error: "Restaurant not found" });

      if (!restaurant.secret_key || !restaurant.public_key) {
        return res.errorResponse(
          true,
          "Restaurant does not have valid payment details"
        );
      }

      const stripe = new Stripe(restaurant.secret_key);
      const MIN_AMOUNT_PKR = 100 * 100;

      const calculateOrderAmount = () => {
        const number = parseFloat(amount) * 100;
        return Math.round(number);
      };

      if (calculateOrderAmount() < MIN_AMOUNT_PKR) {
        throw new Error("Minimum payment amount is 100 PKR");
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: calculateOrderAmount(),
        currency: "pkr",
        receipt_email: user?.email ?? null,
        description: `User (${user?.email}) is paying RS:${amount} for order at ${restaurant.name}`,
        payment_method_types: ["card"],
        metadata: {
          email: user?.email,
        },
      });

      return res.successResponse(
        false,
        {
          clientSecret: paymentIntent.client_secret,
          publishableKey: restaurant.public_key,
          intentId: paymentIntent.id,
        },
        "Payment Intent Created"
      );
    } catch (error) {
      console.log("createIntent: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async createOrderAndPaymentLog(req, res) {
    try {
      const { user } = req;

      if (!user || user.role !== "Customer") {
        return res.errorResponse(
          true,
          "Please login as a customer to place an order"
        );
      }

      const {
        order_products,
        payment_intent_id,
        restaurant_id,
        amount,
        order_number,
        order_type,
      } = req.body;

      //  Create order
      const order = await DB.Order.create({
        customer_id: user._id,
        restaurant_id: restaurant_id,
        amount,
        order_number,
        order_products: order_products,
        order_type: order_type ?? "TAKE_AWAY",
        status: "PENDING",
      });

      //  Create payment log

      // const paymentLog = await DB.PaymentLog.create({
      //   restaurant_id: restaurant_id,
      //   customer_id: user._id,
      //   order_id: order._id,
      //   payment_intent_id: payment_intent_id,
      //   amount,
      //   currency: "pkr",
      //   status: "succeeded",
      //   reference: payment_intent_id,
      // });

      return res.successResponse(
        true,
        { order },
        "Order created successfully! Waiting for restaurant approval before payment."
      );
    } catch (error) {
      console.error("createOrderAndPaymentLog: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // get order history
  async orderHistory(req, res) {
    try {
      const { user } = req;
      const { date } = req.query;

      if (!user) {
        return res.errorResponse(true, "Please login to view order history");
      }

      // Build base filter
      let filter = {};
      if (user.role === "Customer") {
        filter.customer_id = user._id;
      } else if (user.role === "Restaurant") {
        filter.restaurant_id = user._id;
      } else {
        return res.errorResponse(true, "Unauthorized role");
      }

      //  Add date filter if provided
      if (date) {
        const startOfDay = moment(date).startOf("day").toDate();
        const endOfDay = moment(date).endOf("day").toDate();

        filter.createdAt = { $gte: startOfDay, $lte: endOfDay };
      }

      const orders = await DB.Order.find(filter)
        .sort({ updatedAt: -1, createdAt: -1 })
        .populate({
          path: "customer_id",
          select: "name email address contact_number avatar",
        })
        .populate({
          path: "restaurant_id",
          select: "name email address contact_number avatar",
        })
        .populate({
          path: "order_products.menu_id",
          select: "name image item_code category",
          populate: {
            path: "category",
            select: "name",
          },
        })
        .lean(); // returns clean JSON objects

      return res.successResponse(
        false,
        { orders },
        "Order history fetched successfully"
      );
    } catch (error) {
      console.error("orderHistory: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // Update order status
  async updateOrderStatus(req, res) {
    try {
      const { user } = req;
      const { order_id, status } = req.body;

      if (!user) {
        return res.errorResponse(true, "Please login to update order status");
      }

      if (!["Restaurant", "admin", "Customer"].includes(user.role)) {
        return res.errorResponse(true, "Unauthorized role to update status");
      }

      const validStatuses = [
        "PENDING",
        "APPROVED",
        "REJECTED",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
      ];
      if (!validStatuses.includes(status)) {
        return res.errorResponse(true, "Invalid status provided");
      }

      const order = await DB.Order.findById(order_id);
      if (!order) {
        return res.errorResponse(true, "Order not found");
      }

      if (
        user.role === "Restaurant" &&
        order.restaurant_id.toString() !== user._id.toString()
      ) {
        return res.errorResponse(
          true,
          "You can only update your own restaurant orders"
        );
      }

      order.status = status;
      await order.save();

      return res.successResponse(
        false,
        { order },
        `Order status updated to ${status}`
      );
    } catch (error) {
      console.error("updateOrderStatus: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // update approved order
  async updateApprovedOrder(req, res) {
    try {
      const { user } = req;
      const { order_id, payment_intent } = req.body;

      const status = "CONFIRMED";

      if (!user) {
        return res.errorResponse(true, "Please login to update order status");
      }

      if (!["Restaurant", "admin", "Customer"].includes(user.role)) {
        return res.errorResponse(true, "Unauthorized role to update status");
      }

      const validStatuses = [
        "PENDING",
        "APPROVED",
        "REJECTED",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
      ];
      if (!validStatuses.includes(status)) {
        return res.errorResponse(true, "Invalid status provided");
      }

      const order = await DB.Order.findById(order_id);
      if (!order) {
        return res.errorResponse(true, "Order not found");
      }

       if (order?.status !== "APPROVED") {
        return res.errorResponse(true, "Cannot pay for this order.");
      }

      if (
        user.role === "Restaurant" &&
        order.restaurant_id.toString() !== user._id.toString()
      ) {
        return res.errorResponse(
          true,
          "You can only update your own restaurant orders"
        );
      }

      order.status = status;
      await order.save();

      //  Create payment log
      const paymentLog = await DB.PaymentLog.create({
        restaurant_id: order?.restaurant_id,
        customer_id: user._id,
        order_id: order._id,
        payment_intent_id: payment_intent,
        amount: order?.amount,
        currency: "pkr",
        status: "succeeded",
        reference: payment_intent,
      });

      return res.successResponse(
        false,
        { order,paymentLog },
        `Order status updated to ${status}`
      );
    } catch (error) {
      console.error("updateOrderStatus: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // get Payment Details
  async paymentLogs(req, res) {
    try {
      const { user } = req;
      let { page = 1 } = req.query;
      page = parseInt(page, 10);

      const limit = 10;
      const offset = (page - 1) * limit;

      if (!user) {
        return res.errorResponse(true, "Please login to view payment logs");
      }

      let filter = {};
      if (user.role === "Customer") {
        filter.customer_id = user._id;
      } else if (user.role === "Restaurant") {
        filter.restaurant_id = user._id;
      } else {
        return res.errorResponse(true, "Unauthorized role");
      }

      const results = await DB.PaymentLog.find(filter)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .populate({
          path: "customer_id",
          select: "name email address contact_number avatar",
        })
        .populate({
          path: "restaurant_id",
          select: "name email address contact_number avatar",
        })
        .populate({
          path: "order_id",
          select: "order_number amount status",
        })
        .lean();

      const totalItems = await DB.PaymentLog.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length + offset,
          },
        },
        "Payment Logs fetched successfully"
      );
    } catch (error) {
      console.error("paymentLogs: ", error);
      return res.errorResponse(true, error.message);
    }
  },
};

module.exports = PaymentController;
