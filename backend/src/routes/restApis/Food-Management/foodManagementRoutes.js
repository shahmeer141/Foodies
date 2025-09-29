const express = require("express");
const { checkPermission } = require("../../../middleware/checkPermission");
const { FoodManagementController } = require("../../../controller");

const router = express.Router();

// ------------- Size Creation ---------------

// Add Size
router.post("/size/add", checkPermission(), FoodManagementController.createSize);

// Update Size
router.patch("/size/update", checkPermission(), FoodManagementController.updateSize);

// Sizes Listing
router.get("/size/list", checkPermission(), FoodManagementController.sizeListing);

// All Sizes Listing
router.get("/size/all", checkPermission(), FoodManagementController.allSizeListing);

// Remove Size 
router.delete("/size/remove", checkPermission(), FoodManagementController.removeSize);





// ------------- Ingredient Category Creation ---------------

// Add ingredient-category
router.post("/ingredient-category/add", checkPermission(), FoodManagementController.createIngredientCategory);

// Update ingredient-Category
router.patch("/ingredient-category/update", checkPermission(), FoodManagementController.updateIngredientCategory);

// ingredient-Categories Listing
router.get("/ingredient-category/list", checkPermission(), FoodManagementController.ingredientCategoryListing);

// All ingredient-Categories Listing
router.get("/ingredient-category/all", checkPermission(), FoodManagementController.allIngredientCategoryListing);

// Remove ingredient-Category 
router.delete("/ingredient-category/remove", checkPermission(), FoodManagementController.removeIngredientCategory);




// ------------- Ingredient Creation ---------------

// Add ingredient
router.post("/ingredient/add", checkPermission(), FoodManagementController.createIngredient);

// Update ingredient
router.patch("/ingredient/update", checkPermission(), FoodManagementController.updateIngredient);

// ingredient Listing
router.get("/ingredient/list", checkPermission(), FoodManagementController.ingredientListing);

// All ingredient Listing
router.get("/ingredient/all", checkPermission(), FoodManagementController.allIngredientListing);

// Remove ingredient 
router.delete("/ingredient/remove", checkPermission(), FoodManagementController.removeIngredient);






// ------------- Menu Creation ---------------
// Add Menu
router.post("/menu/add", checkPermission(), FoodManagementController.createMenu);
// Update Menu
router.patch("/menu/update", checkPermission(), FoodManagementController.updateMenu);
// Menu Listing
router.get("/menu/list", checkPermission(), FoodManagementController.menuListing);
// All Menu Listing
router.get("/menu/all", checkPermission(), FoodManagementController.allMenuListing);
// Menu Detail
router.get("/menu/detail", checkPermission(), FoodManagementController.getMenuDetail);
// Remove Menu
router.delete("/menu/remove", checkPermission(), FoodManagementController.removeMenu);



// ------------------ Menu Sizes Creation ---------------
// Add Menu Size
router.post("/menu-size/add", checkPermission(), FoodManagementController.createMenuSize);
// Update Menu Size
router.patch("/menu-size/update", checkPermission(), FoodManagementController.updateMenuSize);
// Menu Sizes Listing
router.get("/menu-size/list", checkPermission(), FoodManagementController.menuSizeListing);
// All Menu Sizes Listing
router.get("/menu-size/all", FoodManagementController.allMenuSizesByMenuId);
// Remove Menu Size
router.delete("/menu-size/remove", checkPermission(), FoodManagementController.removeMenuSize);


// ------------- Category Creation ( Admin Side Control ) ---------------
// Add Category
router.post("/category/add", FoodManagementController.createCategory);
// Update Category
router.patch("/category/update", checkPermission(), FoodManagementController.updateCategory);
// Category Listing
router.get("/category/list", checkPermission(), FoodManagementController.categoryListing);
// All Category Listing
router.get("/category/all", FoodManagementController.allCategoryListing);
// Remove Category
router.delete("/category/remove", checkPermission(), FoodManagementController.removeCategory);


module.exports = router;
