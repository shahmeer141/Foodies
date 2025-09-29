const mongoose = require("mongoose");
const { Schema } = mongoose;

const IngredientsSchema = new Schema(
  {
    name: { type: String, default: "", trim: true },
    price: { type: Number, default: 0 },
    category: {
      type: Schema.Types.ObjectId,
      ref: "IngredientCategory",
      required: true
    },
    restaurant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, 
    },
    size: {
      type: Schema.Types.ObjectId,
      ref: "Size",
      required: true
    },

    is_active: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

module.exports = IngredientsSchema;
