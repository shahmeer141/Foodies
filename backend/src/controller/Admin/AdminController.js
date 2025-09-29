const DB = require("../../dbConfig/schema/schema")
const { makeToken } = require("../../Helper/makeToken");
const ENV = require("../../Helper/ENV/environment");
const {
    uploadImageInStorage,
    unlinkImageFromStorage,
} = require("../../Helper/fileUpload");
const {
    hashString,
    checkPassword,
} = require("../../Helper/helper");


const AdminController = {
    async GetAllCustomer(req, res) {
        try {
            let { page = 1 } = req.query;
            page = parseInt(page, 10);
            const limit = 10;
            const offset = (page - 1) * limit;

            const customers = await DB.User.find({ role: "Customer", is_deleted: { $ne: true } })
                .select("-password -__v -address -__v -verified_by -__v -forget_password -__v -otp -__v -email_verified -__v -avatar -__v -public_key -__v -secret_key")
                .sort({ createdAt: -1 })
                .skip(offset)
                .limit(limit)
                .lean();


            const totalItems = await DB.User.countDocuments({ role: "Customer", is_deleted: { $ne: true }});
            const totalPages = Math.ceil(totalItems / limit);
            const hasNextPage = offset + limit < totalItems;


            return res.successResponse(false, {
                data: customers,
                pagination: {
                    totalItems,
                    currentPage: page,
                    limit,
                    hasNextPage,
                    totalPages,
                    showing: customers.length * page,
                },
            }, "Customer List Fetched Successfully");
        } catch (error) {
            console.error("Error fetching customers:", error);
            return res.errorResponse(true, "Failed to fetch customers");
        }
    },


    async GetAllRestaurants(req, res) {
        try {
            let { page = 1 } = req.query;
            page = parseInt(page, 10);
            const limit = 10;
            const offset = (page - 1) * limit;

            const restaurants = await DB.User.find({ role: "Restaurant", is_deleted: { $ne: true } })
                 .select("-password -__v -verified_by -__v -forget_password -__v -otp -__v -email_verified -__v -public_key -__v -secret_key")
                .sort({ createdAt: -1 })
                .skip(offset)
                .limit(limit)


            const totalItems = await DB.User.countDocuments({ role: "Restaurant", is_deleted: { $ne: true } });
            const totalPages = Math.ceil(totalItems / limit);
            const hasNextPage = offset + limit < totalItems;

            return res.successResponse(false, {
                data: restaurants,
                pagination: {
                    totalItems,
                    currentPage: page,
                    limit,
                    hasNextPage,
                    totalPages,
                    showing: restaurants.length * page,
                },
            }, "Restaurant List Fetched Successfully");

        } catch (error) {
            sole.error("Error fetching restaurant:", error);
            return res.errorResponse(true, "Failed to fetch restaurant");
        }

    },


    async GetAllOrders(req, res) {
        try {
            let { page = 1 } = req.query;
            page = parseInt(page, 10);
            const limit = 10;
            const offset = (page - 1) * limit;


            const AllOrders = await DB.Order.find({})
                .populate("restaurant_id", "name email avatar")
                .populate("customer_id", "name email avatar")
                .sort({ createdAt: -1 })
                .skip(offset)
                .limit(limit);

            
            const totalItems = await DB.Order.countDocuments();
            const totalPages = Math.ceil(totalItems / limit);
            const hasNextPage = offset + limit < totalItems;

            return res.successResponse(false, {
                data: AllOrders,
                pagination: {
                    totalItems,
                    currentPage: page,
                    limit,
                    hasNextPage,
                    totalPages,
                    showing: AllOrders.length * page,
                },
            }, "Order History Fetched Successfully");


        } catch (error) {
            console.error("Error fetching orders:", error);
            return res.errorResponse(true, "Failed to fetch orders");

        }
    },

    async getAllPayments(req, res) {
        try {
            let { page = 1 } = req.query;
            page = parseInt(page, 10);
            const limit = 10;
            const offset = (page - 1) * limit;

            const payments = await DB.PaymentLog.find({})
                .populate("customer_id", "name email")
                .populate("restaurant_id", "name email")
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 });


            const totalItems = await DB.PaymentLog.countDocuments({});
            const totalPages = Math.ceil(totalItems / limit);
            const hasNextPage = offset + limit < totalItems;

            return res.successResponse(false, {
                data: payments,
                pagination: {
                    totalItems,
                    currentPage: page,
                    limit,
                    hasNextPage,
                    totalPages,
                    showing: payments.length * page,
                },
            }, "Payment History Fetched Successfully");
            
        } catch (error) {
            console.error("Error fetching payment logs:", error);
            return res.errorResponse(true, "Failed to fetch payment logs");
        }
    },



  


    async updateRestaurantStatus(req, res) {
        try {
            const { id } = req.params;
            const { attributes } = req.body;


            const updatedRestaurant = await DB.User.findOneAndUpdate(
                { _id: id, role: "Restaurant" },
                { is_active: attributes.is_active },
                { new: true }
            );

            if (!updatedRestaurant) {
                return res.status(404).json({ message: "Restaurant not found" });
            }

            return res.successResponse(true,{
                data: updatedRestaurant
            },"Restaurant Status Updated");
        } catch (error) {
            console.error("Update error:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    },

// getting all category list
    async getAllCategories(req, res) {
        try {

            let { page = 1 } = req.query;
            page = parseInt(page, 10);
            const limit = 10;
            const offset = (page - 1) * limit;


            const AllCategories = await DB.Category.find({})
                .sort({ createdAt: -1 })
                .skip(offset)
                .limit(limit)


            const totalItems = await DB.Category.countDocuments({})
            const totalPages = Math.ceil(totalItems / limit);
            const hasNextPage = offset + limit < totalItems;

            return res.successResponse(false, {
                data: AllCategories,
                pagination: {
                    totalItems,
                    currentPage: page,
                    limit,
                    hasNextPage,
                    totalPages,
                    showing: AllCategories.length * page,
                },
            }, "All category fetched Successfully");

        } catch (error) {
            console.error("Error fetching all categories:", error);
            return res.status(500).json({
                message: "Internal server error",
            });
        }
    },


// Deleting user
    async DeleteForUser(req, res) {
        try {
            const { id } = req.params;

            const user = await DB.User.findById({ _id: id, is_deleted: false });
            if (!user) {
                return res.errorResponse(true, "User not found");
            }

            user.is_deleted = true;
            await user.save();

            return res.successResponse(true,null,`${user.role} deleted successfully`);
        } catch (error) {
            console.error("Soft delete failed:", error);
            return res.errorResponse(true, "Soft delete failed");
        }

    },

    //---------------Category------------------

    async CreateCategory(req, res) {
        try {
            const { name = "", is_active = false } = req.body;

            if (!name || name.trim() === "") {
                return res.errorResponse(true, "Category name is required", 400);
            }
            const ExistingName= await DB.Category.findOne({name});

            if(ExistingName){
                return res.errorResponse(true,null,"Category name already exist Select another name")
            };

            const categoryObj = { name, is_active };

            const NewCategory = await DB.Category.create(categoryObj);

            if (!NewCategory) {
                return res.errorResponse(true, "Category not Created", 400);
            }

            return res.successResponse( true, NewCategory, "Category Created Successfully" );
        } catch (error) {

            return res.errorResponse(true, error.message);
        }
    },


    async UpdateCategoryOnAdmin(req, res) {
        try {
            const categoryId = req.params.id;
            const { name = "", is_active = false } = req.body;

            if (!categoryId) {
                return res.errorResponse(true, "Category ID is Needed");
            }
            if (!name) {
                return res.errorResponse(true, "Category Name is Needed")
            }
            const update = await DB.Category.findByIdAndUpdate(categoryId, {
                name,
                is_active,
            })

            if (!update) return res.errorResponse(true, "No Category found")


            return res.successResponse(true,null,"Category Updated Successfully"
            )

        } catch (error) {
            return res.errorResponse(true, error.message);
        }

    },

    async DeleteCategory(req, res) {
        try {
            const categoryId = req.params.id;
            const isUsed = await DB.Menu.findOne({ category: categoryId })

            if (isUsed) {
               return res.errorResponse(true, "Category is Used in Menu can Not Delete it");
            }

            const deleteCategory = await DB.Category.findByIdAndDelete(categoryId)

            if (!deleteCategory) {
                return res.errorResponse(true, "Category not found")
            }
            return res.successResponse(true, null,"Category Deleted Successfully")


        } catch (error) {
            return res.errorResponse(true, error.message);
        }
    },

    async UpdateAdmin(req, res) {
        try {
            const { body, files, user } = req;
            const {
                contact_number,
                name,
                email,
            } = body;

            const profilePic = files?.profile_image;
            console.log(profilePic)


            if (email && email !== user.email) {
                const isExists = await DB.User.findOne({ email: email });
                if (isExists) {
                    return res.errorResponse(true, "User with the same email already exists");
                }
                user.email = email;
            }


            if (contact_number) user.contact_number = contact_number;
            if (name) user.name = name;


            if (profilePic) {
                const { success, file_path, message } = await uploadImageInStorage(profilePic);
                if (file_path !== user.avatar) {
                    await unlinkImageFromStorage(user.avatar);
                }
                if (success === 0) return res.errorResponse(true, message);
                user.avatar = file_path;
            }

            await user.save();

            const tokenExpiry = ENV.SESSION_OUT_AFTER;
            const { token, userObject } = await makeToken(user, tokenExpiry, false);

            return res.successResponse(
                true,
                { token, userObject },
                "Profile Updated"
            );
        } catch (error) {
            console.log("updateProfile error:", error);
            return res.errorResponse(true, error.message);
        }
    },

    async AdminPasswordUpdate(req, res) {
        try {
            const { body, user } = req;
            const {
                password,
                current_password,
                new_password,
            } = body;


            if (password) {
                user.password = hashString(password);
            }

            if (current_password || new_password) {
                if (!current_password || !new_password) {
                    return res.errorResponse(true, "Both fields are required");
                }
                const isMatch = checkPassword(current_password, user.password);

                if (!isMatch) {
                    return res.errorResponse(true, "Old password is wrong");
                } else {
                    user.password = hashString(new_password);
                    await user.save();
                    const tokenExpiry = ENV.SESSION_OUT_AFTER;
                    const { token, userObject } = await makeToken(
                        user,
                        tokenExpiry,
                        false
                    );
                    return res.successResponse(
                        true,
                        { token, userObject },
                        "Password Updated"
                    );
                }
            }
        } catch (error) {
            console.log("Error in password update: ", error);
            return res.errorResponse(true, error.message);
        }
    },

    //---------------- getting all dashborad card data from database-----------

    async DashBoardCardData(req, res) {
        try {
            const [totalcustomers, totalcategories, totalrestaurants, totalorders, totalpayments] = await Promise.all([
                DB.User.countDocuments({ role: "Customer",is_deleted: {$ne: true} }),
                DB.Category.countDocuments(),
                DB.User.countDocuments({ role: "Restaurant",is_deleted: {$ne: true} }),
                DB.Order.countDocuments(),
                DB.PaymentLog.countDocuments()
            ])

            const data = {
                totalcustomers,
                totalcategories,
                totalrestaurants,
                totalorders,
                totalpayments
            }

            return res.successResponse(false,data,"Dashborad data")

        } catch (error) {
            console.error(err);
            return res.errorResponse(true, error.message);

        }
    },
}

module.exports = AdminController