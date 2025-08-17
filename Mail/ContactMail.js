const { createTransport } = require("./MailTransporter");
const {parsed} = require('dotenv').config()
const SendContactEmailer = async (data) => {
    const transporter = createTransport()
    const MailOptions = {
        from: {
            name: 'PumpShot Home Contact',
            address: `${parsed.EMAIL}`
        },
        to: parsed.EMAIL,
        subject: "Home Contact Mail",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #333333;">PumpShot  Contact Form!</h1>
                <p style="color: #666666;">From ${data.name},</p>
                <p style="color: #666666;">with email ${data.email},</p>
                 <p style="color: #666666; font-weight:bold;">${data.message}</p>

            </div>
        `
    };

    transporter.sendMail(MailOptions, (err) => {
        if (err) {
            console.log('Error:', err);
        } else {
            console.log('Email sent successfully!');
        }
    });
};

module.exports=SendContactEmailer