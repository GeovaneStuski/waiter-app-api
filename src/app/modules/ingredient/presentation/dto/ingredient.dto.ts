import { IsNotEmpty, IsString } from 'class-validator';

export class CreateIngredientDto {
  @IsString()
  @IsNotEmpty({ message: 'Icon is required' })
  icon: string;

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}

export class UpdateIngredientDto {
  @IsString()
  @IsNotEmpty({ message: 'Icon is required' })
  icon: string;

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}
