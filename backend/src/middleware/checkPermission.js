const { verifyAccessToken } = require("../Helper/helper");
const DB = require("../dbConfig/schema/schema");

exports.checkPermission = () => {
  return async function (req, res, next) {
    try {
      const originPath = req.headers["originpath"];
      const tokenWithQuotes = req.headers["authorization"].split(" ")[1];
      const token = tokenWithQuotes.replace(/['"]+/g, "");

      console.log("CHECK PERMISSION TOKEN ===> ", `(( ${token} ))`);

      const roles = ["Customer", "Restaurant", "admin"];

      // decode authorization token
      const decode = await verifyAccessToken(token);
      if (decode == 401) return res.errorResponse(true, "Session Expires", 401);

      // check user exists
      const userObject = await DB.User.findById(decode.id);
      if (!userObject) return res.errorResponse(true, "Invalid User", 401);

      // match token from db to verify it is valid  or not
      const matchToken = await DB.User.findOne({
        _id: decode.id,
        auth_token: token,
      });
      if (!matchToken)
        return res.errorResponse(true, "Invalid Access Token", 401);

      // get user role and status
      const userRole = userObject.role;

      if (roles.includes(userRole)) {
        // check permissions for admin
        req.user = userObject;
        next();
      } else {
        return res.errorResponse(true, "Invalid Role", 401);
      }
    } catch (err) {
      return res.errorResponse(true, "Invalid Request!", 401);
    }
  };
};
