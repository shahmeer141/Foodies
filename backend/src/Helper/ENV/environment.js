// -------------------------------------- GLOBAL VARIABLES ---------------------------------------------------------
const MODE = "development";
// const MODE = 'production';
const MAIL_SERVER = `gmail`;

// -------------------------------------- SERVER PORTS AND URLs -----------------------------------------------------
const PORT = 4000;
const BASE_URL_FOR_API = `http://localhost:${PORT}`

// db string
const foodiesInLocalMachine = "mongodb://localhost:27017/foodies";

const DB_STRING = foodiesInLocalMachine;

const MAIL_LOGO = MODE == "development" ? `http://localhost:4000/static/files/foodies-logo.png` :  `http://100.29.116.64/backend/static/files/foodies-logo.png`;


// -------------------------------------- ENVIRONMENT OBJECT ----------------------------------------------------------
const ENV = {

  PORT,
  BASE_URL: BASE_URL_FOR_API,
  MAIL_LOGO,
  DEFAULT_AVATAR: "sm-default-avatar.png",
  SESSION_OUT_AFTER: MODE == "development" ? `30d` : `5h`,
  // Salt Round for Hashing
  SALT_ROUND: 15,
  // DATABASE
  DB_STRING,
  // MAIL SERVER
  MAIL_SERVER,

  // GMAIL SMTPs
  MAIL_SERVICE: "gmail",
  MAIL_USERNAME: "hamzadev981@gmail.com",
  MAIL_PASSWORD: "eqxlytzzcdocxdtw",

  // JWT Authentication Secret
  TOKEN_SECRET: `JG84HG84HG98HGIRHG985HGHFG9HKHG98YKJG984JKHIGH98HKGLLABCDEFGHI1JKL2MNO73PQR84TU95V0WX6YZ`,

};
module.exports = ENV;