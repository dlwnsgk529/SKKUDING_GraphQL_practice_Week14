import { Injectable } from '@nestjs/common';
import { Restaurant } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';




@Injectable()
export class RestaurantService {
    constructor(private readonly prisma: PrismaService) {}

    getRestaurantList(): Promise<Restaurant[]> {
        return this.prisma.restaurant.findMany();
    }

    getRestaurant(name: string): Promise<Restaurant | null> {
        return this.prisma.restaurant.findUnique({
            where: {name}
        });
    }

    addRestaurant(data: Prisma.RestaurantCreateInput): Promise<Restaurant> {
        return this.prisma.restaurant.create({
            data
        });
    }

    deleteRestaurant(name:string): Promise<Restaurant> {
        return this.prisma.restaurant.delete({
            where: {name}
        });
    }

    updateRestaurant(name:string, data: Prisma.RestaurantUpdateInput): Promise<Restaurant>  {
        return this.prisma.restaurant.update({
            where: {name},
            data
        });
    }
}
