import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "../orders/orders.entity";

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>
  ) {}

  async processPayment(orderId: string) {
    const order = await this.orderRepo.findOne({
      where: { id: orderId },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    if (order.status === "paid") {
      return order;
    }

    // simulate external payment
    await new Promise((resolve) => setTimeout(resolve, 200));

    order.status = "paid";
    await this.orderRepo.save(order);

    return order;
  }
}