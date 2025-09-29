const  mongoose  = require("mongoose");
const UserSchema = require("./users");
const SizesSchema = require("./sizes");
const CategorySchema = require("./category");
const IngredientCategorySchema = require("./ingredient-category");
const IngredientSchema = require("./ingredients");
const MenuSchema = require("./menu");
const MenuSizeSchema = require("./menu-size");
const OrderSchema = require("./order");
const PaymentLogSchema = require("./paymentLogs");

const DB = {
    User: mongoose.model('User', UserSchema),
    // admin side ( menu category )
    Category: mongoose.model('Category', CategorySchema),
    // food management
    Size: mongoose.model('Size', SizesSchema),
    IngredientCategory: mongoose.model('IngredientCategory', IngredientCategorySchema),
    Ingredient: mongoose.model('Ingredient', IngredientSchema),
    Menu: mongoose.model('Menu', MenuSchema),
    MenuSize: mongoose.model('MenuSize', MenuSizeSchema),
    // Order and Payment
    Order: mongoose.model('Order', OrderSchema),
    PaymentLog: mongoose.model('PaymentLog', PaymentLogSchema),

};

module.exports = DB;
