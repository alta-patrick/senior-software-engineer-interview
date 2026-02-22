import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from './database/data-source';
import { TradersModule } from './traders/traders.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(AppDataSource.options),
    TradersModule,
    OrdersModule,
    PaymentsModule,
  ],
})
export class AppModule {}