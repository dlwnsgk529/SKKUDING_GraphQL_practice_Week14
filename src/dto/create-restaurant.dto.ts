import { IsString, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class CreateRestaurantDto {
    @IsString()
    @IsNotEmpty()
    name!: string; // 나중에 Nest가 요청 body로 채워줄 것이라고 명시

    @IsString()
    @IsNotEmpty()
    address!: string;

    @IsString()
    @IsNotEmpty()
    phone!: string;
}