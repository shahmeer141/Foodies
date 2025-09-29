
const express = require("express");
const authRoutes = require("./Auth/authRoutes");
const paymentRoutes = require("./Payment/paymentRoutes");
const generalRoutes = require("./General/generalRoutes");
const foodManagementRoutes = require("./Food-Management/foodManagementRoutes");
const adminRoutes = require ("./Admin/adminRoutes")

const { jsonResponseFormat } = require("../../middleware/jsonResponseFormat");
const router = express.Router();

// Router will use response formate
router.use(jsonResponseFormat);

// Member Dashboard Router ----------------------------------
router.use("/auth/", authRoutes);
router.use("/payment/", paymentRoutes);
router.use("/gen/", generalRoutes);

/// food management routes
router.use("/food-management/", foodManagementRoutes);

//admin routes
router.use("/admin/",adminRoutes)

module.exports = router;