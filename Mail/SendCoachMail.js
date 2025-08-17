const { createTransport } = require("./MailTransporter");
const {parsed} = require('dotenv').config()
const sendCoachRequestMail = async (coach, message) => {
    const transporter = createTransport()
    const MailOptions = {
        from: {
            name: 'PumpShot Administration',
            address: `${parsed.EMAIL}`
        },
        to: coach.email,
        subject: "PumpShot Coach Request Email",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #333333;">PumpShot Coach Condidature!</h1>
                <p style="color: #666666;">Hi ${coach.name},</p>
                <p style="color: #666666; font-weight:bold;">${message}</p>
                
                <p style="color: #666666;">Best regards,<br>PumpShot Administration</p>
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

module.exports=sendCoachRequestMail