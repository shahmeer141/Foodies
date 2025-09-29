const { default: mongoose } = require("mongoose");
const DB = require("../../dbConfig/schema/schema");
const {
  uploadImageInStorage,
  unlinkImageFromStorage,
} = require("../../Helper/fileUpload");


const FoodManagementController = {
  // ---------------- Size API ----------------

  // Create Size
  async createSize(req, res) {
    try {
      const { user } = req;
      const { name = "", is_active = false } = req.body;

      if (!user?._id) {
        return res.errorResponse(true, "Restaurant ID is Required in size creation ")
      }

      const SizeObj = { name, is_active, restaurant_id: user?._id };

      const size = await DB.Size.create(SizeObj);
      if (!size) return res.errorResponse(true, "Size not Created", 400);

      return res.successResponse(true, null, "Size Created Successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async updateSize(req, res) {
    try {
      const { user } = req;
      const { size_id } = req.query;
      const { name = "", is_active = false } = req.body;

      if (!user?._id) return res.errorResponse(true, "Restaurant ID is Required in Update Size")
      if (!size_id) return res.errorResponse(true, "Size ID is required", 400);

      const size = await DB.Size.findByIdAndUpdate(size_id, {
        name,
        is_active,
        restaurant_id: user?._id,
      });

      if (!size) return res.errorResponse(true, "Size not Updated", 400);

      return res.successResponse(true, null, "Size Updated Successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // Remove size
  async removeSize(req, res) {
    try {
      const { size_id } = req.query;

      const result = await DB.Size.findByIdAndDelete(size_id);
      if (!result) return res.errorResponse(true, "Size not Found", 400);

      return res.successResponse(true, null, "Size Deleted Successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // Size List
  async sizeListing(req, res) {
    try {
      const { user } = req;

      let { page = 1 } = req.query;

      page = parseInt(page, 10);
      const limit = 10;
      const offset = (page - 1) * limit;

      const filter = {
        restaurant_id: user?._id,
      };

      const results = await DB.Size.find(filter)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.Size.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length * page,
          },
        },
        "Size Listing"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // get all sizes
  async allSizeListing(req, res) {
    try {
      const { user } = req;
      if (!user) {
        return res.errorResponse(true, "Restaurant ID is Reduired in All Size Listing")
      }
      const results = await DB.Size.find({ is_active: true, restaurant_id: user._id, })
        .sort({ createdAt: -1 })
        .lean();

      return res.successResponse(
        false,
        {
          items: results,
        },
        "All Size Listing"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // ---------------- Ingredient Category API ----------------

  // Create Category
  async createIngredientCategory(req, res) {
    try {
      const { user } = req;

      if (!user) {
        return res.errorResponse(true, "Restaurant ID is Reduired in Create Ingerident Category")
      }

      const { name = "", is_active = false } = req.body;

      const CategoryObj = { name, is_active, restaurant_id: user?._id };

      const category = await DB.IngredientCategory.create(CategoryObj);
      if (!category)
        return res.errorResponse(true, "Ingredient Category not Created", 400);

      return res.successResponse(
        true,
        null,
        "Ingredient Category Created Successfully"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },
  // Update Category
  async updateIngredientCategory(req, res) {
    try {

      const { category_id } = req.query;

      const { user } = req

      if (!user?._id) {
        return res.errorResponse(true, "Restaurnat ID is Required in Update Ingetident Category")
      }

      const { name = "", is_active = false, } = req.body;

      if (!category_id)
        return res.errorResponse(true, "Category ID is required", 400);

      const size = await DB.IngredientCategory.findByIdAndUpdate(category_id, {
        name,
        is_active,
        restaurant_id: user?._id
      });
      if (!size) return res.errorResponse(true, "Category not Updated", 400);

      return res.successResponse(true, null, "Category Updated Successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // Remove Category
  async removeIngredientCategory(req, res) {
    try {
      const { category_id } = req.query;

      const result = await DB.IngredientCategory.findByIdAndDelete(category_id);
      if (!result) return res.errorResponse(true, "Category not Found", 400);

      return res.successResponse(true, null, "Category Deleted Successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // Ingredient Categories
  async ingredientCategoryListing(req, res) {
    try {
      let { page = 1 } = req.query;
      const { user } = req;

      page = parseInt(page, 10);
      const limit = 10;
      const offset = (page - 1) * limit;

      const filter = {
        restaurant_id: user?._id
      };

      const results = await DB.IngredientCategory.find(filter)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.IngredientCategory.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length * page,
          },
        },
        "Ingredient Category Listing"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // Get All Ingredient Categories
  async allIngredientCategoryListing(req, res) {
    try {
      const { user } = req;
      const finalRestaurant = user._id

      if (!finalRestaurant._id) {
        return res.errorResponse(true, "Restaurnat ID is Required in All-Ingerident-Category-Listing")
      }
       
      const results = await DB.IngredientCategory.find({ is_active: true,restaurant_id:finalRestaurant })
        .sort({ createdAt: -1 })
        .lean();

      return res.successResponse(
        false,
        {
          items: results,
        },
        "All Ingredient Category Listing"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // ---------------- Ingredient API ----------------

  // Create Ingredient
  async createIngredient(req, res) {
    try {
      const { user } = req;

      const {
        name = "",
        price = 0,
        category,
        size,
        is_active = true,
      } = req.body;

      if (!category || !size) {
        return res.errorResponse(true, "Category and Size are required", 400);
      }
      if (!user?._id) {
        return res.errorResponse(true, "Restaurnat ID is Required in Creating-Ingeridents")
      }

      const ingredient = await DB.Ingredient.create({
        name,
        price,
        category,
        size,
        is_active,
        restaurant_id: user?._id
      });

      if (!ingredient) {
        return res.errorResponse(true, "Ingredient not Created", 400);
      }

      return res.successResponse(true, null, "Ingredient Created Successfully");
    } catch (error) {
      console.log("createIngredient: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // Update Ingredient
  async updateIngredient(req, res) {
    try {
      const { ingredient_id } = req.query;
      const { user } = req;
      const {
        name = "",
        price = 0,
        category,
        size,
        is_active = true,
      } = req.body;

      if (!ingredient_id) {
        return res.errorResponse(true, "Ingredient ID is required", 400);
      }
      if (!user?._id) {
        return res.errorResponse(true, "Restaurant ID is required in Update-Ingeridents");
      }

      const updated = await DB.Ingredient.findByIdAndUpdate(ingredient_id, {
        name,
        price,
        category,
        size,
        is_active,
        restaurant_id: user?._id,
      });

      if (!updated) {
        return res.errorResponse(true, "Ingredient not Updated", 400);
      }

      return res.successResponse(true, null, "Ingredient Updated Successfully");
    } catch (error) {
      console.log("updateIngredient: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // Remove Ingredient
  async removeIngredient(req, res) {
    try {
      const { ingredient_id } = req.query;

      if (!ingredient_id) {
        return res.errorResponse(true, "Ingredient ID is required", 400);
      }

      const result = await DB.Ingredient.findByIdAndDelete(ingredient_id);

      if (!result) {
        return res.errorResponse(true, "Ingredient not Found", 400);
      }

      return res.successResponse(true, null, "Ingredient Deleted Successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Ingredient Listing
  async ingredientListing(req, res) {
    try {
      let { page = 1 } = req.query;

      const { user } = req;

      page = parseInt(page, 10);
      const limit = 10;
      const offset = (page - 1) * limit;

      const filter = {
        restaurant_id: user?._id
      };

      const results = await DB.Ingredient.find(filter)
        .populate("category", "_id name")
        .populate("size", "_id name")
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.Ingredient.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length * page,
          },
        },
        "Ingredient Listing"
      );
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Get All Ingredients
  async allIngredientListing(req, res) {
    try {
      const { user } = req;
      if (!user?._id) {
        return res.errorResponse(true, "Restaurant ID is Required in ALL-INGERIDENT-LISTING")
      }
      const results = await DB.Ingredient.find({ is_active: true, restaurant_id: user?._id })
        .populate("category", "_id name")
        .populate("size", "_id name")
        .sort({ createdAt: -1 })
        .lean();

      return res.successResponse(
        false,
        {
          items: results,
        },
        "All Ingredient Listing"
      );
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // ---------------- Menu API ----------------

  // Create Menu
  async createMenu(req, res) {
    try {
      const { user } = req;
      const {
        name = "",
        category,
        item_code = "",
        is_active = true,
      } = req.body;
      const menuImage = req?.files?.image;


      if (!user?._id) {
        return res.errorResponse(true, "Restaurant Id is Required in CREATING-MENU")
      }
      if (!name || !item_code || !category || !menuImage) {
        return res.errorResponse(
          true,
          "Name, Item Code, Category, and Image are required",
          400
        );
      }

      const existing = await DB.Menu.findOne({ item_code,restaurant_id:user._id });
      if (existing) {
        return res.errorResponse(true, "Item Code must be unique", 409);
      }

      const { file_path, message, success } = await uploadImageInStorage(
        menuImage
      );
      if (!success)
        return res.errorResponse(true, message || "Image Upload Failed", 400);

      const menuObj = {
        name,
        category,
        item_code,
        is_active,
        image: file_path,
        restaurant_id: user?._id
      };

      const menu = await DB.Menu.create(menuObj);
      if (!menu) return res.errorResponse(true, "Menu not Created", 400);

      return res.successResponse(true, null, "Menu Created Successfully");
    } catch (error) {
    
      return res.errorResponse(true, error.message);
    }
  },

  // Update Menu
  async updateMenu(req, res) {
    try {
      const { menu_id } = req.query;
      const { user } = req;
      const {
        name = "",
        category,
        item_code = "",
        is_active = true,
      } = req.body;
      const menuPic = req?.files?.image;

      if (!menu_id) return res.errorResponse(true, "Menu ID is required", 400);
      if (!user?._id) {
        return res.errorResponse(true, "Restaurant Id is Required in Updating-MENU")
      }

      const menu = await DB.Menu.findById(menu_id);
      if (!menu) return res.errorResponse(true, "Menu not found", 404);

      // 🔍 Check if another menu has the same item_code
      const duplicate = await DB.Menu.findOne({
        item_code,
        restaurant_id:user._id,
        _id: { $ne: menu_id }, 
      });

      if (duplicate) {
        return res.errorResponse(true, "Item Code must be unique", 409);
      }

      let file_path = menu.image;

      if (menuPic) {
        const uploadRes = await uploadImageInStorage(menuPic);
        if (!uploadRes.success)
          return res.errorResponse(
            true,
            uploadRes.message || "Image Upload Failed",
            400
          );

        file_path = uploadRes.file_path;

        // Remove old image
        if (menu.image) await unlinkImageFromStorage(menu.image);
      }

      const updatedMenu = await DB.Menu.findByIdAndUpdate(menu_id, {
        name,
        category,
        item_code,
        is_active,
        image: file_path,
        restaurant_id: user?._id
      });

      if (!updatedMenu) return res.errorResponse(true, "Menu not Updated", 400);

      return res.successResponse(true, null, "Menu Updated Successfully");
    } catch (error) {
     
      return res.errorResponse(true, error.message);
    }
  },

  // Delete Menu
  async removeMenu(req, res) {
    try {
      const { menu_id } = req.query;

      if (!menu_id) return res.errorResponse(true, "Menu ID is required", 400);

      const menu = await DB.Menu.findByIdAndDelete(menu_id);

      if (!menu) return res.errorResponse(true, "Menu not Found", 400);

      if (menu.image) await unlinkImageFromStorage(menu.image);

      return res.successResponse(true, null, "Menu Deleted Successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Paginated Menu Listing
  async menuListing(req, res) {
    try {
      let { page = 1 } = req.query;

      const { user } = req;

      page = parseInt(page, 10);
      const limit = 10;
      const offset = (page - 1) * limit;

      if (!user?._id) {
        return res.errorResponse(true, "Restaurnat ID is Required in MENU-LISTING")
      }

      const filter = { restaurant_id: user?._id };

      const results = await DB.Menu.find(filter)
        .populate("category", "_id name")
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.Menu.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length * page,
          },
        },
        "Menu Listing"
      );
    } catch (error) {
      console.log("menuListing: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // Get All Active Menus
  async allMenuListing(req, res) {
    try {
      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(true, "Restaurnat ID is Required in ALL-MENU-LISTING")
      }
      const results = await DB.Menu.find({ is_active: true, restaurant_id: user?._id })
        .populate("category", "_id name")
        .sort({ createdAt: -1 })
        .lean();

      return res.successResponse(false, { items: results }, "All Menu Listing");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // get Single Menu Detail
  async getMenuDetail(req, res) {
    try {
      const { menu_id } = req.query;
      const { user } = req;

      if (!menu_id) return res.errorResponse(true, "Menu ID is required", 400);
      if (!mongoose.isValidObjectId(menu_id)) return res.errorResponse(true, "Invalid Menu ID", 400);

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnat ID is Required in GET-MENU-DETAIL")
      }

      const menu = await DB.Menu.findOne({
        _id: menu_id,
        restaurant_id: user._id
      })
        .populate("category", "_id name")
        .lean();

      if (!menu) return res.errorResponse(true, "Menu not found", 404);
      return res.successResponse(false, { item: menu }, "Menu Detail");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // -------------------- Menu Size Control -----------------------

  // Create Menu Size
  async createMenuSize(req, res) {
    try {
      let {
        menu_id,
        size,
        ingredients = [],
        buying_cost,
        selling_price,
        quantity = null,
        is_active = true,
      } = req.body;

      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnat ID is required in CREATE-MENU-SIZE")
      }

      if (!Array.isArray(ingredients)) {
        if (typeof ingredients === "string") {
          ingredients = [ingredients];
        } else {
          ingredients = [];
        }
      }

      if (!menu_id || !size || !buying_cost || !selling_price) {
        return res.errorResponse(
          true,
          "Menu, Size, Buying Cost, and Selling Price are required",
          400
        );
      }

      // Optional: Check uniqueness of (menu_id + size)
      const existing = await DB.MenuSize.findOne({ menu_id, size });
      if (existing) {
        return res.errorResponse(
          true,
          "This menu already has this size defined",
          400
        );
      }

      const newMenuSize = await DB.MenuSize.create({
        menu_id,
        size,
        ingredients,
        buying_cost,
        selling_price,
        quantity,
        is_active,
        restaurant_id: user?._id

      });

      if (!newMenuSize)
        return res.errorResponse(true, "Menu Size not created", 400);

      return res.successResponse(true, null, "Menu Size created successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Update Menu Size
  async updateMenuSize(req, res) {
    try {
      const { menu_size_id } = req.query;
      const {
        size,
        ingredients = [],
        buying_cost,
        selling_price,
        quantity = null,
        is_active = true,
      } = req.body;

      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnat ID is required in UPDATE-MENU-SIZE")
      }

      if (!menu_size_id)
        return res.errorResponse(true, "Menu Size ID is required", 400);

      const updated = await DB.MenuSize.findByIdAndUpdate(
        menu_size_id,
        {
          size,
          ingredients,
          buying_cost,
          selling_price,
          quantity,
          is_active,
          restaurant_id: user?._id
        },
        { new: true }
      );

      if (!updated)
        return res.errorResponse(true, "Menu Size not updated", 400);

      return res.successResponse(true, null, "Menu Size updated successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Remove Menu Size
  async removeMenuSize(req, res) {
    try {
      const { menu_size_id } = req.query;

      if (!menu_size_id)
        return res.errorResponse(true, "Menu Size ID is required", 400);

      const deleted = await DB.MenuSize.findByIdAndDelete(menu_size_id);

      if (!deleted) return res.errorResponse(true, "Menu Size not found", 404);

      return res.successResponse(true, null, "Menu Size deleted successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Menu Size Listing
  async menuSizeListing(req, res) {
    try {
      let { page = 1, menu_id } = req.query;
      page = parseInt(page);
      const limit = 10;
      const offset = (page - 1) * limit;
      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnt ID is Required in MENU-SIZE-LISTING")
      }
      const filter = {
        restaurant_id: user?._id
      };

      if (menu_id) filter.menu_id = menu_id;

      const items = await DB.MenuSize.find(filter)
        .populate("menu_id", "_id name")
        .populate("size", "_id name")
        .populate("ingredients", "_id name")
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.MenuSize.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);

      return res.successResponse(
        false,
        {
          items,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            totalPages,
            hasNextPage: offset + limit < totalItems,
          },
        },
        "Menu Sizes Listing"
      );
    } catch (error) {
    
      return res.errorResponse(true, error.message);
    }
  },

  // Get All Active Menu Sizes
  async allMenuSizesByMenuId(req, res) {
    try {
      const { menu_id, } = req.query;
      if (!menu_id)
        return res.errorResponse(true, "Menu ID is required", 400);

      const items = await DB.MenuSize.find({
        menu_id,
        is_active: true,
        
      })
        .populate("size", "_id name")
        .populate("ingredients", "_id name price")
        .sort({ createdAt: -1 })
        .lean();
      

      return res.successResponse(false, { items }, "All Sizes for this Menu");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // -------------------- Category Control ( Admin Category ) -----------------------

  // Create Category
  async createCategory(req, res) {
    try {
      const { name = "", is_active = false } = req.body;
      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnt ID is Required in MENU-SIZE-LISTING")
      }
      const categoryObj = { name, is_active, restaurant_id: user?._id };

      const category = await DB.Category.create(categoryObj);
      console.log(category)
      if (!category)
        return res.errorResponse(true, "Category not Created", 400);

      return res.successResponse(true, null, "Category Created Successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  async updateCategory(req, res) {
    try {
      const { category_id } = req.query;
      const { name = "", is_active = false } = req.body;

      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnt ID is Required in UPDATE-CATEGORY")
      }

      if (!category_id)
        return res.errorResponse(true, "Category ID is required", 400);

      const Category = await DB.Category.findByIdAndUpdate(category_id, {
        name,
        is_active,
        restaurant_id: user?._id,
      });
      if (!Category)
        return res.errorResponse(true, "Category not Updated", 400);

      return res.successResponse(true, null, "Category Updated Successfully");
    } catch (error) {
    
      return res.errorResponse(true, error.message);
    }
  },

  // Remove Category
  async removeCategory(req, res) {
    try {
      const { category_id } = req.query;

      const result = await DB.Category.findByIdAndDelete(category_id);
      if (!result) return res.errorResponse(true, "Category not Found", 400);

      return res.successResponse(true, null, "Category Deleted Successfully");
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },

  // Category List
  async categoryListing(req, res) {
    try {
      let { page = 1 } = req.query;

      page = parseInt(page, 10);
      const limit = 10;
      const offset = (page - 1) * limit;
      const { user } = req;

      if (!user?._id) {
        return res.errorResponse(ture, "Restaurnt ID is Required in CATEGORY-LISTING")
      }

      const filter = {
        restaurant_id: user?._id
      }

      const results = await DB.Category.find(filter)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean();

      const totalItems = await DB.Category.countDocuments(filter);
      const totalPages = Math.ceil(totalItems / limit);
      const hasNextPage = offset + limit < totalItems;

      return res.successResponse(
        false,
        {
          items: results,
          pagination: {
            totalItems,
            currentPage: page,
            limit,
            hasNextPage,
            totalPages,
            showing: results.length * page,
          },
        },
        "Category Listing"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  // get all Category
  async allCategoryListing(req, res) {
    try {
       const { user } = req;
      const results = await DB.Category.find({is_active:true})
        .sort({ createdAt: -1 })
        .lean();

      return res.successResponse(
        false,
        {
          items: results,
        },
        "All Category Listing"
      );
    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  },
};

module.exports = FoodManagementController;