const express = require("express");
const { GeneralController } = require("../../../controller");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

router.get("/restaurants", GeneralController.getAllRestaurant);

router.get("/restaurants/detail/:id", GeneralController.getRestaurantById)

router.get("/restaurants/get-menu-byCategory",GeneralController.getMenusByCategoryIDandRestaurantID)


module.exports = router;

