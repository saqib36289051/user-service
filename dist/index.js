import "dotenv/config";
import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { AppDataSource } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRoutes);
app.use(errorHandler);
const PORT = Number(process.env.PORT || 5000);
AppDataSource.initialize()
    .then(() => {
    console.log("Data source initialized");
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
})
    .catch((err) => {
    console.error("Error during Data Source initialization", err);
});
