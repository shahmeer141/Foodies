const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, default: null },
    email: { type: String, default: null, index: true },
    password: { type: String, default: null },
    role: { type: String, default: null, index: true },
    address: { type: String, default: null },
    contact_number: { type: String, default: null },
    email_verified_at: { type: Date, default: null },
    verified_by: { type: String, default: "OTP" },
    avatar: { type: String, default: null },
    auth_token: { type: String, default: null },
    // Boolean Columns
    is_active: { type: Boolean, default: false, index: true },
    is_deleted: {type: Boolean,default: false, },
    email_verified: { type: Boolean, default: false }, 
    public_key: { type: String, default: null },
    secret_key: { type: String, default: null },

    forget_password: [
      {
        pin_code: { type: String, default: null },
        is_used: { type: Boolean, default: false },
        expire_at: { type: Date, default: null },
      },
    ],
    otp: [
      {
        // forgot password history
        otp: { type: String, default: null },
        is_used: { type: Boolean, default: false },
        expire_at: { type: Date, default: null },
      },
    ],
  },
  { timestamps: true }
);

module.exports = UserSchema;
