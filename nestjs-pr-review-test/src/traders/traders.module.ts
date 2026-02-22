import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TradersController } from './traders.controller';
import { TradersService } from './traders.service';
import { Trader } from './traders.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Trader])],
  controllers: [TradersController],
  providers: [TradersService],
  exports: [TradersService],
})
export class TradersModule {}