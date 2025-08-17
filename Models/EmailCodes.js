const mongoose = require("mongoose");

const EmailCodeVerificationSchema = new mongoose.Schema({
    code: { type: Number },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" }
}, { timestamps: true });

const EmailCodes = mongoose.model("EmailCodeVerification", EmailCodeVerificationSchema);

module.exports = EmailCodes;
