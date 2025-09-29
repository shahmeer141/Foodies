const { default: mongoose } = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId,ref:"Ingredient",required: true }, 
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  price: { type: Number, default: 0 },
});

const orderProductSchema = new mongoose.Schema({
  menu_name: { type: String, required: true },
  size_name: { type: String, required: true },
  menu_id: { type: mongoose.Schema.Types.ObjectId, ref: "Menu", required: true },
  menu_size_id: { type: mongoose.Schema.Types.ObjectId, ref: "MenuSize", required: true },
  total_price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  unit_price: { type: Number, required: true },
  ingredients: [ingredientSchema], 
});

const orderSchema = new mongoose.Schema(
  {
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    restaurant_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    order_number: { type: String, required: true },
    amount: { type: Number, required: true }, // total in PKR
    order_products: [orderProductSchema],
    status: {
      type: String,
      enum: ["PENDING","APPROVED","REJECTED", "CONFIRMED", "CANCELLED", "COMPLETED"],
      default: "PENDING",
    },
    order_type: {
      type: String,
      enum: ["TAKE_AWAY", "DINE_IN"],
      default: "TAKE_AWAY",
    },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: true }
);


module.exports = orderSchema;
