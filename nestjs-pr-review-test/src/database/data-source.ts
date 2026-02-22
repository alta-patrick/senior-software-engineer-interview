import { DataSource } from "typeorm";
import { Trader } from "../traders/traders.entity";
import { Order } from "../orders/orders.entity";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_DATABASE || "trading_db",
  entities: [Trader, Order],
  synchronize: true,
  logging: false,
});