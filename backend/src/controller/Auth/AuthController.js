const path = require("path");
const moment = require("moment");
const ENV = require("../../Helper/ENV/environment");
const { sendMail } = require("../../Helper/mailer");
const { makeToken } = require("../../Helper/makeToken");
const {
  hashString,
  checkPassword,
  generateRandomString,
} = require("../../Helper/helper");
const DB = require("../../dbConfig/schema/schema");
const {
  uploadImageInStorage,
  unlinkImageFromStorage,
} = require("../../Helper/fileUpload");

const AuthController = {
  // new signup
  async signUp(req, res) {
    try {
      const { body, files } = req;
      const profile_image = files?.profile_image;
      const {
        name = null,
        email,
        password,
        retype_password,
        role = "Customer",
        contact_number = null,
        address = null,
      } = body;

      // find user by email
      const user = await DB.User.findOne({ email });
      if (user)
        return res.errorResponse(
          true,
          "User with the same email already exists",
          400
        );

      // check again if password does not match with the retype password attribute
      if (password != retype_password)
        return res.errorResponse(true, "Passwords must match", 400);

      let avatar = ENV.DEFAULT_AVATAR;

      if (profile_image) {
        const { success, file_path, message } = await uploadImageInStorage(
          profile_image
        );
        if (success == 0) return res.errorResponse(true, message);
        avatar = file_path;
      }

      let userObject = {
        name,
        contact_number,
        email,
        role,
        address,
        is_active: false,
        avatar,
        password: hashString(password),
      };

      const createUser = await DB.User.create(userObject);
      if (!createUser)
        return res.errorResponse(true, "Error while creating user.", 400);

      // update user
      await createUser.save();

      // send verification otp email
      await sendVerifyOtp(createUser, req);

      return res.successResponse(true, { success: true }, "Sign Up Success");
    } catch (error) {
      console.log("signUp: ", error);
      return res.errorResponse(true, error.message);
    }
  },
  // forget password - integrated done!
  async verifyOtp(req, res) {
    try {
      const { otp, email } = req.query;

      // find the email address is existing or not
      const isExists = await DB.User.findOne({ email });
      if (!isExists) return res.errorResponse(true, "Invalid email", 400);

      // CHECK OTP IS MATCHED
      const otpObj = isExists.otp.find((obj) => obj.otp === otp);
      if (!otpObj) return res.errorResponse(true, "Invalid OTP", 400);

      // CHECK OTP IS USED OR NOT
      if (otpObj.is_used)
        return res.errorResponse(true, "OTP already used", 400);

      // check otp is expired or not
      const dbExpiryDate = moment(otpObj.expire_at);
      const currentDate = moment();

      // Compare the current date with the expiry date
      const hasExpired = currentDate.isAfter(dbExpiryDate);
      if (hasExpired) return res.errorResponse(true, "OTP expired", 400);

      // Update is_used to true
      otpObj.is_used = true;
      isExists.email_verified = true;
      isExists.email_verified_at = new Date();
      // New ( Verification method OTP/Admin )
      isExists.verified_by = "OTP";
      await isExists.save();

      return res.successResponse(true, { success: true }, "OTP Verified");
    } catch (error) {
      console.log("verifyOtp: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // login - integrated done!
  async login(req, res) {
    try {
      const { email, password } = req.body;

      // find user
      const user = await DB.User.findOne({
        $or: [{ email }, { username: email }],
        is_deleted:false,
      });
      if (!user)
        return res.errorResponse(true, "Invalid username or email", 400);

      // check user email is verified
      if (!user.email_verified) {
        await sendVerifyOtp(user, req);
        return res.successResponse(
          true,
          { otp: user.email },
          "Please verify your email"
        );
      }

      // match user password
      const isMatch = checkPassword(password, user.password);
      if (!isMatch) return res.errorResponse(true, "Invalid Credientials", 400);

      // make authenticated token
      const expireAt = ENV.SESSION_OUT_AFTER;
      const isLogin = true;
      const { token, userObject } = await makeToken(user, expireAt, isLogin);

      // update user token
      user.auth_token = token;
      await user.save();

      return res.successResponse(true, { token, userObject }, "Login Success");
    } catch (error) {
      console.log("login: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // me api
  // update token
  async token(req, res, next) {
    try {
      const { user } = req;

      const { token, userObject } = await makeToken(user);

      return res.successResponse(false, { token, userObject }, "token");
    } catch (error) {
      console.log("token: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  //  Admin Login
  async adminLogin(req, res) {

    try {
      const { email, password } = req.body;

      const user = await DB.User.findOne({
        $and: [
          { role:"admin" },
          { $or: [{ email }, { username: email }] },
        ],
      });

      if (!user)
        return res.errorResponse(true, "Invalid username or email", 400);

      //match user password
      let isMatch = checkPassword(password, user.password);


      if (!isMatch) return res.errorResponse(true, "Invalid password", 400);

      // make authenticated token
      const expireAt = ENV.SESSION_OUT_AFTER;
      const isLogin = true;
      const { token, userObject } = await makeToken(user, expireAt, isLogin);

      // update user token
      user.auth_token = token;

      await user.save();

      return res.successResponse(true, {
        accessToken: token,
        tokenType: "Bearer",
        user: userObject,
      }, "Login Success");


      // return res.successResponse(
      //   true,
      //   {token,userObject },
      //   "Login Success"
      // );
    } catch (error) {
      console.log("login: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // forget password - integrated done!
  async forgetPassword(req, res) {
    try {
      const { email } = req.query;

      // find the email address is existing or not
      const isExists = await DB.User.findOne({ email });
      if (!isExists) return res.errorResponse(true, "Invalid email", 400);

      const currentDate = moment();
      const expiryDate = currentDate.add(1, "hours");
      const otp = generateRandomString(6);

      const otpObj = { otp, expire_at: expiryDate };
      isExists.otp.push(otpObj);
      await isExists.save();

      // Send Verify Email Otp
      let User = `${isExists.name}`;

      //  new Email

      const logoUrl = ENV.MAIL_LOGO;

      let message = {
        en: `<center><img width="100px" style="margin: 0 auto; width: 100px; height: 100px; object-fit: contain;" src="${logoUrl}" alt="LOGO" /></center>
      <div style="margin: .8rem 0;"><b> Dear ${User},</b></div>
      <div>Requested a Password Reset for Foodies! </div>
      <div>
          To ensure the security of your account and complete the registration process, we kindly ask you to verify
          your email address use otp below:
      </div>
      <div
          style="background-color: #ea4d3c; width: fit-content; padding: 10px 20px 10px 20px; color: white; border-radius: .3rem; margin: .8rem auto;">
          ${otp}
      </div>
      <div>
          By verifying your email, you'll gain full access to all the features and benefits of Foodies. If you did not
          sign up for an account with us, please disregard this email.
      </div>
      <div style="text-align: left;">
          Thank you for choosing Foodies.</b>
      </div>
      <div style="margin-top: .8rem;"><b>Best regards,</b></div>
      <div><b>Foodies Team</b></div>`,
      };

      const emailContent = message["en"];

      const titles = {
        en: "Forgot Password (Foodies)",
      };

      const title = titles["en"];

      const forgetObject = { pin_code: otp, expire_at: expiryDate };

      // Send Referral Link
      const template = path.resolve("./src/template/forgotPassword.html");
      const replacements = { emailContent };

      sendMail(
        { email: isExists.email, subject: title },
        template,
        replacements
      );

      isExists.forget_password.push(forgetObject);
      await isExists.save();

      return res.successResponse(
        true,
        { linkSent: true },
        "Reset Password OTP sent to your email"
      );
    } catch (error) {
      console.log("forgetPassword: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // verify forgot password link - integrated done!
  async resetPassword(req, res) {
    try {
      const { email, pin, password } = req.body;

      // verify user id
      const isExists = await DB.User.findOne({ email });
      if (!isExists) return res.errorResponse(false, "Invalid User", 404);

      // CHECK PIN IS MATCHED
      const pinObj = isExists.forget_password.find(
        (obj) => obj.pin_code == pin
      );
      if (!pinObj) return res.errorResponse(true, "Invalid Pin Code", 400);

      // CHECK OTP IS USED OR NOT
      if (pinObj.is_used)
        return res.errorResponse(true, "Reset PIN is already used", 400);

      // check otp is expired or not
      const dbExpiryDate = moment(pinObj.expire_at);
      const currentDate = moment();

      // Compare the current date with the expiry date
      const hasExpired = currentDate.isAfter(dbExpiryDate);
      if (hasExpired)
        return res.errorResponse(true, "Reset Pin Code was expired", 400);

      // pin code is valid and has not expired yet!
      pinObj.is_used = true;
      isExists.password = hashString(password);
      await isExists.save();

      return res.successResponse(
        true,
        { success: true },
        "Password Updated Successfully"
      );
    } catch (error) {
      console.log("resetPassword: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // update profile details
  async updateProfile(req, res) {
    try {
      const { body, files, user } = req;
      const {
        address,
        contact_number,
        name,
        password,
        email,
        current_password,
        new_password,
        public_key,
        secret_key,
      } = body;

      const profilePic = files?.profile_image;

      if (email && email != user.email) {
        // find if user with the same email already exists
        const isExists = await DB.User.findOne({ email: email });
        if (isExists)
          return res.errorResponse(
            true,
            "User with the same email already exists"
          );
        user.email = email;
      }

      // update profile details
      if (address) user.address = address;
      if (contact_number) user.contact_number = contact_number;
      if (name) user.name = name;
      if (secret_key) user.secret_key = secret_key;
      if (public_key) user.public_key = public_key;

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

      // update profile pic if user want to change
      if (profilePic) {
        const { success, file_path, message } = await uploadImageInStorage(
          profilePic
        );
        if (file_path != user.avatar) await unlinkImageFromStorage(user.avatar);
        if (success == 0) return res.errorResponse(true, message);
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
      console.log("updateProfile: ", error);
      return res.errorResponse(true, error.message);
    }
  },
};

async function sendVerifyOtp(user, req) {
  // make other variables
  const currentDate = moment();
  const expiryDate = currentDate.add(1, "hours");
  const otp = generateRandomString(6);

  const otpObj = { otp, expire_at: expiryDate };
  user.otp.push(otpObj);
  await user.save();

  // Send Verify Email Otp
  let User = `${user.name}`;

  //  new Email

  const logoUrl = ENV.MAIL_LOGO;

  let message = {
    en: `<center><img width="100px" style="margin: 0 auto; width: 100px; height: 100px; object-fit: contain;" src="${logoUrl}" alt="LOGO" /></center>
      <div style="margin: .8rem 0;"><b> Dear ${User},</b></div>
      <div> Thank you for signing up for Foodies! </div>
      <div>
          To ensure the security of your account and complete the registration process, we kindly ask you to verify
          your email address use otp below:
      </div>
      <div
          style="background-color: #ea4d3c; width: fit-content; padding: 10px 20px 10px 20px; color: white; border-radius: .3rem; margin: .8rem auto;">
          ${otp}
      </div>
      <div>
          By verifying your email, you'll gain full access to all the features and benefits of Foodies. If you did not
          sign up for an account with us, please disregard this email.
      </div>
      <div style="text-align: left;">
          Thank you for choosing Foodies.</b>
      </div>
      <div style="margin-top: .8rem;"><b>Best regards,</b></div>
      <div><b>Foodies Team</b></div>`,
  };

  const emailContent = message["en"];

  const titles = {
    en: "Verify Your Email Address for Foodies",
  };

  const title = titles["en"];

  const template = path.resolve("./src/template/verifyOtp.html");
  const replacements = { emailContent };

  sendMail({ email: user.email, subject: title }, template, replacements);
}

module.exports = AuthController;