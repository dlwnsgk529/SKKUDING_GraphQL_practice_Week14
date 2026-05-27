import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from 'src/dto/create-restaurant.dto';
import { Prisma } from '@prisma/client';
import { UpdateRestaurantDto } from 'src/dto/update-restaurant.dto';

//return restaurant list
@Controller('restaurant')
export class RestaurantController {
    constructor(private readonly restaurantService: RestaurantService) {}

    @Get()
    async getRestaurantList() {
        return { 
            success: true,
            data: await this.restaurantService.getRestaurantList()
        };
    }

    @Get('search')
    async getRestaurant(@Query('restaurantName') restaurantName:string) {
        const result = await this.restaurantService.getRestaurant(restaurantName);

        if (!result) {
            throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
        }
        return { success: true, data: result };
    }

    @Post()
    @HttpCode(201)
    async addRestaurant(@Body() newRestaurant: CreateRestaurantDto) {
        try {
            const result = await this.restaurantService.addRestaurant(newRestaurant);
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new HttpException('이미 해당 맛집 정보가 존재합니다.', HttpStatus.CONFLICT);
            }
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Delete()
    async deleteRestaurant(@Query('restaurantName') restaurantName: string) {
        try {
            const result = await this.restaurantService.deleteRestaurant(restaurantName);
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
                throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
            }
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Patch()
    async updateRestaurant(@Query('restaurantName') restaurantName: string, @Body() updateData: UpdateRestaurantDto) {
        try {
            const result = await this.restaurantService.updateRestaurant(restaurantName, updateData);
            return { success: true, data: result };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
                throw new HttpException('해당 맛집 정보가 존재하지 않습니다.', HttpStatus.NOT_FOUND);
            }
            throw new HttpException('서버 오류', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
