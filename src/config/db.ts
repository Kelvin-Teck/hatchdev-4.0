import dotenv from "dotenv";
dotenv.config();
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.DATABASE_NAME as string,
  process.env.DATABASE_USER as string,
  process.env.DATABASE_PASSWORD,
  {
    host: process.env.DATABASE_HOST as string,
    dialect: "postgres",
    port: Number(process.env.DATABASE_PORT)
  },
);
