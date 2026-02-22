import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Trader } from "../traders/traders.entity";

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  traderId: string;

  @Column("decimal")
  amount: number;

  @Column()
  status: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;

  @ManyToOne(() => Trader, (trader) => trader.orders)
  trader: Trader;
}