const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, default: null },
    is_active: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

module.exports = CategorySchema;
