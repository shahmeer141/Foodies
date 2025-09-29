const mongoose = require("mongoose");
const { Schema } = mongoose;

const MenuSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    restaurant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, 
    },
    image: { type: String, default: null },
    item_code: { type: String, unique: true, required: true },
    is_active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports =  MenuSchema;
