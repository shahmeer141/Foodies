const mongoose = require("mongoose");
const { Schema } = mongoose;

const MenuSizeSchema = new Schema(
  {
    menu_id: {
      type: Schema.Types.ObjectId,
      ref: "Menu",
      required: true,
    },
    restaurant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, 
    },
    size: {
      type: Schema.Types.ObjectId,
      ref: "Size",
      required: true,
    },
    ingredients: [
      {
        type: Schema.Types.ObjectId,
        ref: "Ingredient",
      },
    ],
    buying_cost: {
      type: Number,
      required: true,
    },
    selling_price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      default: null,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = MenuSizeSchema;
