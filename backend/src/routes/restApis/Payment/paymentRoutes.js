const express = require("express");
const { PaymentController } = require("../../../controller");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

// Create Intent
router.post("/create-intent", checkPermission(), PaymentController.createIntent);

// paid subscription
router.post("/create-order", checkPermission(), PaymentController.createOrderAndPaymentLog);

// update approved order
router.post("/update-approved-order", checkPermission(), PaymentController.updateApprovedOrder);

// get order history
router.get("/order-history", checkPermission(), PaymentController.orderHistory);

// Update order status
router.put("/update-order-status",checkPermission(),PaymentController.updateOrderStatus);

// Get payment logs
router.get("/payment-logs", checkPermission(), PaymentController.paymentLogs);

module.exports = router;
