import { MiddlewareConsumer, Module, NestModule, NotFoundException } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RestaurantModule } from './restaurant/restaurant.module';
import { LoggerMiddleware } from './middleware/logger.middlware';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [RestaurantModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');
  }
}
