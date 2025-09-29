const express = require("express");
const { AuthController } = require("../../../controller");
const validateRequest = require("../../../middleware/validateRequest");
const {
  signUpSchema,
  verifyOtpSchema,
  loginSchema,
  forgetPasswordSchema,
  verifyForgetPwdLinkSchema,
} = require("../../../validation/authSchema");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

// SignUp User
router.post("/sign-up", validateRequest(signUpSchema), AuthController.signUp);

// verify otp
router.get("/verify-otp", validateRequest(verifyOtpSchema), AuthController.verifyOtp);

// Forgot password
router.get("/forget-password", validateRequest(forgetPasswordSchema), AuthController.forgetPassword);

// verify Forgot password link and reset password
router.post("/verify-forgot-pwd-link", validateRequest(verifyForgetPwdLinkSchema), AuthController.resetPassword);

// Login User
router.post("/login", validateRequest(loginSchema), AuthController.login);

// Admin Login
router.post("/admin-login", validateRequest(loginSchema), AuthController.adminLogin);

// Login User
router.post("/update-profile-details", checkPermission(), AuthController.updateProfile);

// me api
router.get("/me", checkPermission(), AuthController.token);



module.exports = router;
