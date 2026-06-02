import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { PrismaModule } from '../prisma/prisma.module'
import { RestaurantResolver } from './restaurant.resolver';

@Module({
  imports: [PrismaModule], // 추가
  providers: [RestaurantService, RestaurantResolver]
})
export class RestaurantModule {}
