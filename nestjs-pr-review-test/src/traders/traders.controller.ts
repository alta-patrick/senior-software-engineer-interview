import { Controller, Get, Query } from "@nestjs/common";
import { TradersService } from "./traders.service";

@Controller("traders")
export class TradersController {
  constructor(private readonly tradersService: TradersService) {}

  @Get("search")
  async search(@Query("keyword") keyword: string) {
    return this.tradersService.searchTraders(keyword);
  }
}