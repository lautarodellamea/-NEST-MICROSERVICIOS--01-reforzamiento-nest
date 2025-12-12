import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsNumber()
  @Type(() => Number) // esto intenta transformar el valor a un número, si no se puede, se lanza un error
  price: number;
}
