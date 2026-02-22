import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Order } from "../orders/orders.entity";

@Entity("trd_trader")
export class Trader {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column({ default: "active" })
  status: string;

  @OneToMany(() => Order, (order) => order.trader)
  orders: Order[];
}