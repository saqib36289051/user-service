import * as AuthService from "../services/auth.service.js";
import { OAuth2Client } from "google-auth-library";
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
export const signupController = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const token = await AuthService.signup(name, email, password);
        res.json({ token });
    }
    catch (err) {
        next(err);
    }
};
export const loginController = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const token = await AuthService.login(email, password);
        res.json({ token });
    }
    catch (err) {
        next(err);
    }
};
export const forgotPasswordController = async (req, res, next) => {
    try {
        const { email } = req.body;
        await AuthService.forgotPassword(email);
        res.json({ ok: true });
    }
    catch (err) {
        next(err);
    }
};
export const resetPasswordController = async (req, res, next) => {
    try {
        const { token, newPassword } = req.body;
        const jwt = await AuthService.resetPassword(token, newPassword);
        res.json({ token: jwt });
    }
    catch (err) {
        next(err);
    }
};
export const googleController = async (req, res, next) => {
    try {
        const { idToken } = req.body; // frontend sends Google ID token
        const ticket = await client.verifyIdToken({
            idToken,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        if (!payload)
            throw new Error("Invalid Google token payload");
        const googleId = payload.sub;
        const email = payload.email;
    }
    catch (err) {
        next(err);
    }
};
