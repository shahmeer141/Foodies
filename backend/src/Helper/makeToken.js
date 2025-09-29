const DB = require("../dbConfig/schema/schema");
const { generateAccessToken} = require("./helper");

exports.makeToken = async (user, expire_at = "365d", is_login = false) => {

  let userObject = {
    id: user?.id,
    name: user?.name,
    address: user?.address,
    contact_number: user?.contact_number,
    email: user?.email,
    role: user?.role,
    email_verified: user?.email_verified,
    isActive: user?.is_active,
    avatar: user?.avatar ?? "sm-default-avatar.png",
    createdAt: user?.createdAt ?? null, 
     public_key: user?.public_key,
    secret_key: user?.secret_key,
  };

  if (is_login) {
    const tokenObject = { id: user.id, email: user.email, role: user?.role };

    const token = generateAccessToken(tokenObject, expire_at);
    user.auth_token = token;
    await user.save()
    return { token, userObject };
  }

  return { userObject };
};