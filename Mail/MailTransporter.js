const nodemailer = require("nodemailer");

const createTransport = () => {
  const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: "0e836643f51221",
      pass: "49e38200e3d906"
    }
  });
  return transporter;
};

module.exports = {
  createTransport,
};
