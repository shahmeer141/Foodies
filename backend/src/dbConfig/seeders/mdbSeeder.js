const ENV = require("../../Helper/ENV/environment");
const { hashString } = require("../../Helper/helper");
const DB = require("../schema/schema");
const defaultAvatar = ENV.DEFAULT_AVATAR;
const path = require("path");
const fs = require('fs');

// Master DB Seeders
exports.mdbSeeders = async () => {
  await insertAdminUser();
};

const insertAdminUser = async () => {
  try {
    const AdminUser = await DB.User.findOne({ role: 'admin' });

    const hashedPwd = hashString("12345678");

    if (AdminUser) return;
    const adminObj = {
      name: "Foodies Admin",
      username: "Foodies-admin",
      email: "admin@yopmail.com",
      password: hashedPwd,
      role: 'admin',
      address: '---',
      contact_number: '---',
      is_active: true,
      email_verified: true,
      email_verified_at: new Date(),
      avatar: defaultAvatar,
    }

    await DB.User.create(adminObj);
    console.log('Admin User Inserted Successfully');

  } catch (error) {
    console.log("adminUsers Error: ", error);
  }
};
