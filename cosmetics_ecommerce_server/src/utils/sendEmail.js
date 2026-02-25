const nodeMailer = require("nodemailer");

// Send email (google mail)
// const sendEmail = async (options) => {
//   const transporter = nodeMailer.createTransport({
//     service: "gmail",
//     host: process.env.SMPT_HOST,
//     port: process.env.SMPT_PORT,
//     secure: true,
//     auth: {
//       user: process.env.SMPT_MAIL,
//       pass: process.env.SMPT_APP_PASS,
//     },
//     authMethod: "LOGIN",
//   });

//   const mailOptions = {
//     from: {
//       name: "CareShop",
//       address: process.env.SMPT_MAIL,
//     },
//     to: options.to,
//     subject: options.subject,
//     html: options.message,
//   };

//   await transporter.sendMail(mailOptions);
// };

const { MailtrapTransport } = require("mailtrap");

// Send email (mailtrap)
const sendEmail = async (options) => {
  const transporter = nodeMailer.createTransport({
    host: process.env.SMPT_HOST,
    port: process.env.SMPT_PORT,
    auth: {
      user: process.env.SMPT_USER,
      pass: process.env.SMPT_PASS,
    },
  });

  const mailOptions = {
    from: {
      name: "CareShop",
      address: "noreply@cosmetics_ecommerce.com",
    },
    to: options.to,
    subject: options.subject,
    html: options.message,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
