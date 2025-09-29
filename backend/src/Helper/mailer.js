const nodemailer = require("nodemailer");
const handlebars = require("handlebars");
const fs = require("fs");
const ENV = require("./ENV/environment");

const transporter = nodemailer.createTransport({
  service: `${ENV.MAIL_SERVICE}`,
  auth: {
    user: `${ENV.MAIL_USERNAME}`,
    pass: `${ENV.MAIL_PASSWORD}`,
  },
});

exports.sendMail = function (
  { email, subject },
  template,
  replacements,
  ignoreEnv = false
) {
  let recipientEmail = "foodies@yopmail.com"; 
  let mailFromSymbol = " :-)";

    recipientEmail = email;
    mailFromSymbol = "";
  sendMailViaGmail(
    { recipientEmail, mailFromSymbol, subject },
    template,
    replacements
  );
};

// Send Email via GMail Service
function sendMailViaGmail(
  { recipientEmail, mailFromSymbol, subject },
  template,
  replacements
) {
  const SMTP_MailOptions = {
    from: `${ENV.MAIL_USERNAME}${mailFromSymbol}`,
    to: recipientEmail,
    subject: subject,
  };

  const logoUrl = ENV.APP_URL + "/media/logos/full-logo.png";
  const source = fs.readFileSync(template, "utf-8").toString();
  const htmlTemplate = handlebars.compile(source);
  const htmlToSend = htmlTemplate({ ...replacements, logoUrl });

  transporter.sendMail(
    { html: htmlToSend, ...SMTP_MailOptions },
    function (error, info) {
      if (error) console.log("Email error: " + error);
      else console.log("Email sent: " + info.response);
    }
  );
}
