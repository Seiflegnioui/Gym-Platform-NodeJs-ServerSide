const { createTransport } = require("./MailTransporter");
const {parsed} = require('dotenv').config()
const sendVerificationMail = async (user, code) => {
    const transporter = createTransport()
    const MailOptions = {
        from: {
            name: 'Gymedia Support Team',
            address: `${parsed.EMAIL}`
        },
        to: user.email,
        subject: "Gymedia Confirmation Email",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #333333;">Welcome to Gymedia!</h1>
                <p style="color: #666666;">Hi ${user.name},</p>
                <p style="color: #666666;">Please use the following code to verify your email:</p>
                <div style="background-color: #f4f4f4; padding: 10px; margin-bottom: 20px;">
                    <h2 style="color: #333333; margin-top: 0;">Verification Code:</h2>
                    <p style="font-size: 24px; font-weight: bold; color: #0088cc;">${code}</p>
                </div>
                <p style="color: #666666;">If you didn't request this code, you can ignore this email.</p>
                <p style="color: #666666;">Best regards,<br>Gymedia Support Team</p>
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

module.exports=sendVerificationMail