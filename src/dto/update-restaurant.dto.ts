import { IsString, IsOptional } from 'class-validator';

export class UpdateRestaurantDto {
    @IsString()
    @IsOptional()
    name?: string; // optional임을 ?로 명시

    @IsString()
    @IsOptional()
    address?: string;

    @IsString()
    @IsOptional()
    phone?: string;
}