
const nodemailer = require("nodemailer");

const mailSender = async (email, body, title) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: Number(process.env.MAIL_PORT) || 587,
            secure: Number(process.env.MAIL_PORT) === 465,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });

        const info = await transporter.sendMail({
            from: `"LearnMeet - By Aman" <${process.env.MAIL_USER}>`,
            to: email,
            subject: title,
            html: body,
        });

        return info;

    } catch (error) {
        console.error("Email sending failed:", error);
        throw error;
    }
};

module.exports = mailSender;
