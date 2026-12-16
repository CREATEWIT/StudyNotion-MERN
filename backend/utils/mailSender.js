
const nodemailer = require("nodemailer");

const mailSender = async (email, body, title) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST || "smtp.gmail.com",
            port: 587,
            secure: false,
            requireTLS: true,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
            connectionTimeout: 15000,
            greetingTimeout: 15000,
            socketTimeout: 20000,
        });

        // Verify SMTP connection
        await transporter.verify();

        console.log("SMTP connection successful");

        const info = await transporter.sendMail({
            from: `"LearnMeet - By Aman" <${process.env.MAIL_USER}>`,
            to: email,
            subject: title,
            html: body,
        });

        console.log("Email sent:", info.messageId);

        return info;

    } catch (error) {
        console.error("Email sending failed:", error.message);
        throw error;
    }
};

module.exports = mailSender;
