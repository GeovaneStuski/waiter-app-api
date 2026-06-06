import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Ingredient } from '../../domain/entities/ingredient.entity';
import {
  CreateIngredientDto,
  UpdateIngredientDto,
} from '../dto/ingredient.dto';
import { IngredientNotFoundError } from '../../domain/errors/ingredient-not-found.error';
import { FindAllIngredientsUseCase } from '../../domain/use-cases/find-all-ingredients.use-case';
import { FindIngredientByIdUseCase } from '../../domain/use-cases/find-ingredient-by-id.use-case';
import { CreateIngredientUseCase } from '../../domain/use-cases/create-ingredient.use-case';
import { UpdateIngredientUseCase } from '../../domain/use-cases/update-ingredient.use-case';
import { DeleteIngredientUseCase } from '../../domain/use-cases/delete-ingredient.use-case';

@Controller('ingredient')
export class IngredientController {
  constructor(
    private readonly findAllIngredientsUseCase: FindAllIngredientsUseCase,
    private readonly findIngredientByIdUseCase: FindIngredientByIdUseCase,
    private readonly createIngredientUseCase: CreateIngredientUseCase,
    private readonly updateIngredientUseCase: UpdateIngredientUseCase,
    private readonly deleteIngredientUseCase: DeleteIngredientUseCase,
  ) {}
  @Get()
  async listIngredients(
    @Query('search') search: string,
    @Query('limit') limit: number,
    @Query('offset') offset: number,
  ): Promise<Ingredient[]> {
    return this.handleDomainErrors(() =>
      this.findAllIngredientsUseCase.execute({ search, limit, offset }),
    );
  }

  @Get('/:ingredientId')
  async getIngredient(
    @Param('ingredientId') ingredientId: string,
  ): Promise<Ingredient> {
    return this.handleDomainErrors(() =>
      this.findIngredientByIdUseCase.execute(ingredientId),
    );
  }

  @Post()
  async createIngredient(
    @Body() createIngredientDto: CreateIngredientDto,
  ): Promise<Ingredient> {
    return this.handleDomainErrors(() =>
      this.createIngredientUseCase.execute(createIngredientDto),
    );
  }

  @Put('/:ingredientId')
  async updateIngredient(
    @Param('ingredientId') ingredientId: string,
    @Body() updateIngredientDto: UpdateIngredientDto,
  ): Promise<Ingredient> {
    return this.handleDomainErrors(() =>
      this.updateIngredientUseCase.execute({
        ...updateIngredientDto,
        id: ingredientId,
      }),
    );
  }

  @Delete('/:ingredientId')
  async deleteIngredient(
    @Param('ingredientId') ingredientId: string,
  ): Promise<void> {
    return this.handleDomainErrors(() =>
      this.deleteIngredientUseCase.execute(ingredientId),
    );
  }

  private async handleDomainErrors<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof IngredientNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
