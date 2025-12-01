import { DataSource } from "typeorm";
import path from "path";
import { fileURLToPath } from "url";
import { User } from "../entities/User.js";
// Get __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASS,
    database: process.env.DB_NAME || "postgres",
    synchronize: true,
    logging: false,
    entities: [User],
});
