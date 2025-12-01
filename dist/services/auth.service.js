import { AppDataSource } from "../config/db.js";
import { User } from "../entities/User.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";
import crypto from "crypto";
import { sendResetEmail } from "../utils/mailer.js";
const userRepo = AppDataSource.getRepository(User);
export const signup = async (name, email, password) => {
    const existing = await userRepo.findOne({ where: { email } });
    if (existing)
        throw new Error("User already exists");
    const hashed = await hashPassword(password);
    const user = userRepo.create({ name, email, password: hashed });
    await userRepo.save(user);
    return generateToken(user.id);
};
export const login = async (email, password) => {
    const user = await userRepo.findOne({ where: { email } });
    if (!user || !user.password)
        throw new Error("Invalid credentials");
    const ok = await comparePassword(password, user.password);
    if (!ok)
        throw new Error("Invalid credentials");
    return generateToken(user.id);
};
export const forgotPassword = async (email) => {
    const user = await userRepo.findOne({ where: { email } });
    if (!user)
        throw new Error("No user found");
    const token = crypto.randomBytes(20).toString("hex");
    user.resetToken = token;
    user.resetTokenExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 mins
    await userRepo.save(user);
    await sendResetEmail(email, token);
    return true;
};
export const resetPassword = async (token, newPassword) => {
    const user = await userRepo.findOne({ where: { resetToken: token } });
    if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
        throw new Error("Invalid or expired token");
    }
    user.password = await hashPassword(newPassword);
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await userRepo.save(user);
    return generateToken(user.id);
};
export const googleLogin = async (googleId, email, name) => {
    let user = await userRepo.findOne({ where: { googleId } });
    if (!user) {
        // Try find by email in case user previously signed up with email
        user = await userRepo.findOne({ where: { email } });
    }
    if (!user) {
        user = userRepo.create({ googleId, email, name });
        await userRepo.save(user);
    }
    else if (!user.googleId) {
        user.googleId = googleId;
        await userRepo.save(user);
    }
    return generateToken(user.id);
};
