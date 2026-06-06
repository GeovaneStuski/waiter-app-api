import { Module } from '@nestjs/common';
import { IngredientController } from './controllers/ingredient.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { IngredientSchema } from '../infra/persistence/schemas/ingredient.schema';
import { MongooseIngredientRepository } from '../infra/persistence/repositories/mongoose-ingredients.repository';
import {
  INGREDIENT_REPOSITORY,
  IngredientRepository,
} from '../domain/interfaces/ingredient-repository.interface';
import { CreateIngredientUseCase } from '../domain/use-cases/create-ingredient.use-case';
import { DeleteIngredientUseCase } from '../domain/use-cases/delete-ingredient.use-case';
import { FindAllIngredientsUseCase } from '../domain/use-cases/find-all-ingredients.use-case';
import { FindIngredientByIdUseCase } from '../domain/use-cases/find-ingredient-by-id.use-case';
import { UpdateIngredientUseCase } from '../domain/use-cases/update-ingredient.use-case';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Ingredient', schema: IngredientSchema },
    ]),
  ],
  controllers: [IngredientController],
  providers: [
    MongooseIngredientRepository,
    {
      provide: INGREDIENT_REPOSITORY,
      useExisting: MongooseIngredientRepository,
    },
    {
      provide: CreateIngredientUseCase,
      useFactory: (ingredientRepository: IngredientRepository) =>
        new CreateIngredientUseCase(ingredientRepository),
      inject: [INGREDIENT_REPOSITORY],
    },
    {
      provide: DeleteIngredientUseCase,
      useFactory: (ingredientRepository: IngredientRepository) =>
        new DeleteIngredientUseCase(ingredientRepository),
      inject: [INGREDIENT_REPOSITORY],
    },
    {
      provide: FindAllIngredientsUseCase,
      useFactory: (ingredientRepository: IngredientRepository) =>
        new FindAllIngredientsUseCase(ingredientRepository),
      inject: [INGREDIENT_REPOSITORY],
    },
    {
      provide: FindIngredientByIdUseCase,
      useFactory: (ingredientRepository: IngredientRepository) =>
        new FindIngredientByIdUseCase(ingredientRepository),
      inject: [INGREDIENT_REPOSITORY],
    },
    {
      provide: UpdateIngredientUseCase,
      useFactory: (ingredientRepository: IngredientRepository) =>
        new UpdateIngredientUseCase(ingredientRepository),
      inject: [INGREDIENT_REPOSITORY],
    },
  ],
})
export class IngredientModule {}
