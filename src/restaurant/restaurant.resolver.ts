import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { NotFoundException } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { Restaurant } from './entities/restaurant.entity';
import { CreateRestaurantInput } from './dto/create-restaurant.input';
import { UpdateRestaurantInput } from './dto/update-restaurant.input';

@Resolver(() => Restaurant)
export class RestaurantResolver {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Query(() => [Restaurant])
  restaurants() {
    return this.restaurantService.getRestaurantList();
  }

  @Query(() => Restaurant)
  async restaurant(@Args('name') name: string) {
    const result = await this.restaurantService.getRestaurant(name);

    if (!result) {
      throw new NotFoundException('해당 맛집 정보가 존재하지 않습니다.');
    }

    return result;
  }

  @Mutation(() => Restaurant)
  createRestaurant(@Args('input') input: CreateRestaurantInput) {
    return this.restaurantService.addRestaurant(input);
  }

  @Mutation(() => Restaurant)
  updateRestaurant(
    @Args('name') name: string,
    @Args('input') input: UpdateRestaurantInput,
  ) {
    return this.restaurantService.updateRestaurant(name, input);
  }

  @Mutation(() => Restaurant)
  deleteRestaurant(@Args('name') name: string) {
    return this.restaurantService.deleteRestaurant(name);
  }
}