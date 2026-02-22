import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class TradersService {
  constructor(private readonly dataSource: DataSource) {}

  async searchTraders(keyword: string) {
    const traders = await this.dataSource.query(
      `SELECT * FROM trd_trader WHERE name LIKE '%${keyword}%'`
    );

    const results = [];

    for (const trader of traders) {
      const orders = await this.dataSource.query(
        `SELECT * FROM orders WHERE trader_id = '${trader.id}'`
      );

      results.push({
        ...trader,
        orders,
      });
    }

    return results;
  }
}