const express = require("express")
const { AdminController } = require("../../../controller")
const { checkPermission } = require("../../../middleware/checkPermission");


const router = express.Router();

//getcustomer 
router.get("/customer",checkPermission(), AdminController.GetAllCustomer)

//getrestaurant
router.get("/restaurant", checkPermission(), AdminController.GetAllRestaurants)

//getAllOrder
router.get("/orders",checkPermission(), AdminController.GetAllOrders)

//getpayment 
router.get("/payment",checkPermission(), AdminController.getAllPayments)


//restaurant status
router.put("/restaurant/:id",checkPermission(), AdminController.updateRestaurantStatus);

//getting un used category 
router.get("/category/unused",checkPermission(), AdminController.getAllCategories);

//deletion for user
router.delete("/user/:id",checkPermission(), AdminController.DeleteForUser)

//category creation 
router.post("/category",checkPermission(),AdminController.CreateCategory)

//category delete
router.delete("/category/:id",checkPermission(),AdminController.DeleteCategory)

//update category
router.patch("/category/update/:id",checkPermission(),AdminController.UpdateCategoryOnAdmin)

//profile update 
router.post("/update-profile",checkPermission(),AdminController.UpdateAdmin)

//password update
router.post("/change-password",checkPermission(),AdminController.AdminPasswordUpdate)

//all user 
router.get("/dashboard", checkPermission(), AdminController.DashBoardCardData)



module.exports = router;