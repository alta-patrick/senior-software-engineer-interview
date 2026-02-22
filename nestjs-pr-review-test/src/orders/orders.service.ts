import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "./orders.entity";

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>
  ) {}

  async getOrdersSummary() {
    const orders = await this.orderRepo.find();

    for (const order of orders) {
      const count = await this.orderRepo.count({
        where: { traderId: order.traderId },
      });

      order["totalOrdersByTrader"] = count;
    }

    return orders;
  }
}