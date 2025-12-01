import { Router } from "express";
import {
signupController,
loginController,
forgotPasswordController,
resetPasswordController,
googleController,
} from "../controllers/auth.controller.js";


const router = Router();


router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);
router.post("/google", googleController);


export default router;