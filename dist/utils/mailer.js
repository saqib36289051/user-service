import nodemailer from "nodemailer";
export const sendResetEmail = async (to, token) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASS }
    });
    const resetURL = `${process.env.FRONTEND_URL}/reset-password/${token}`;
    await transporter.sendMail({
        from: process.env.EMAIL,
        to,
        subject: "Reset Your Password",
        html: `<p>Click to reset password:</p><a href="${resetURL}">${resetURL}</a>`
    });
};
