import {
  IsArray,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  image_path: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0.1)
  @Max(100000)
  price: number;

  @IsMongoId()
  @IsNotEmpty()
  @MaxLength(50)
  category: string;

  @IsArray()
  @IsNotEmpty()
  @IsMongoId({ each: true })
  @MaxLength(50, { each: true })
  ingredients: string[];
}

export class UpdateProductDto {
  @IsString()
  @IsNotEmpty()
  image_path: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0.1)
  @Max(100000)
  price: number;

  @IsMongoId()
  @IsNotEmpty()
  @MaxLength(50)
  category: string;

  @IsArray()
  @IsNotEmpty()
  @IsMongoId({ each: true })
  @MaxLength(50, { each: true })
  ingredients: string[];
}
