const DB = require("../../dbConfig/schema/schema");



const GeneralController = {
  async getAllRestaurant(req, res) {
    try {
      const { query } = req.query;

      if (!query || query.trim() === "") {
        return res.status(400).json({ message: "Query is required" });
      }
      const restaurant = await DB.User.find({
        role: "Restaurant",
        is_deleted:false,
        is_active:true,
        secret_key: {$ne: null},
        public_key: {$ne: null},
        $or: [
          { name: { $regex: query, $options: "i" } },
          { address: { $regex: query, $options: "i" } },
        ],
      }).select("name address avatar")

      return res.status(200).json({ items: restaurant })

    } catch (error) {
      console.log(error)
      return res.status(500).json({ message: "Error in Fetching restaurant" })
    }
  },

  async getRestaurantById(req, res) {
    try {
      const { id } = req.params;

      const restaurant = await DB.User.findOne({ _id: id, role: "Restaurant" }).lean()

      if (!restaurant) {
        return res.status(404).json({ message: "Restaurant not found" });
      }

      res.status(200).json({ items: restaurant });
    } catch (error) {
      console.error("Error getting restaurant by ID:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  },


  async getMenusByCategoryIDandRestaurantID(req, res) {
    try {
      const { categoryId, restaurantId } = req.query;

      if (!categoryId || !restaurantId) {
        return res.errorResponse(true, "Category ID is required", 400);
      }

      const menus = await DB.Menu.find({
        category: categoryId,
        restaurant_id:restaurantId,
        is_active: true,
      })
        .populate("category", "_id name")
        .sort({ createdAt: -1 })
        .lean();

      const NewMenus = menus.map(menu => ({
        ...menu,
        menu_id: menu._id, 
      }));

      return res.successResponse(false, { items: NewMenus }, "Menus fetched by category");

    } catch (error) {
      
      return res.errorResponse(true, error.message);
    }
  }

}

module.exports = GeneralController;

