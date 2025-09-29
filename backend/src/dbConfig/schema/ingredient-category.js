const mongoose = require("mongoose");

const IngredientCategorySchema = new mongoose.Schema(
  {
    name: { type: String, default: null },
    is_active: { type: Boolean, default: false, index: true },
    restaurant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = IngredientCategorySchema;
