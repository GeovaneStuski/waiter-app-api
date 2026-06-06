import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { FindAllCategoriesUseCase } from '../../domain/use-cases/find-all-categories.use-case';
import { FindCategoryUseCase } from '../../domain/use-cases/find-category-by-id.use-case';
import { CreateCategoryDto } from '../dtos/category.dto';
import { CreateCategoryUseCase } from '../../domain/use-cases/create-category.use-case';
import { UpdateCategoryUseCase } from '../../domain/use-cases/update-category.use-case';
import { CategoryNotFoundError } from '../../domain/errors/not-found-category.error';
import { DeleteCategoryUseCase } from '../../domain/use-cases/delete-category.use-case';

@Controller('category')
export class CategoryController {
  constructor(
    private readonly findAllCategoriesUseCase: FindAllCategoriesUseCase,
    private readonly findCategoryUseCase: FindCategoryUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
  ) {}
  @Get()
  async listCategories(
    @Param('search') search: string,
    @Param('limit') limit: number,
    @Param('offset') offset: number,
  ) {
    return this.handleDomainErrors(() =>
      this.findAllCategoriesUseCase.execute({ search, limit, offset }),
    );
  }

  @Get('/:categoryId')
  async getCategory(@Param('categoryId') categoryId: string) {
    return this.handleDomainErrors(() =>
      this.findCategoryUseCase.execute(categoryId),
    );
  }

  @Post()
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.handleDomainErrors(() =>
      this.createCategoryUseCase.execute(createCategoryDto),
    );
  }

  @Put('/:categoryId')
  async updateCategory(
    @Body() updateCategoryDto: CreateCategoryDto,
    @Param('categoryId') categoryId: string,
  ) {
    return this.handleDomainErrors(() =>
      this.updateCategoryUseCase.execute(categoryId, updateCategoryDto),
    );
  }

  @Delete('/:categoryId')
  async deleteCategory(@Param('categoryId') categoryId: string) {
    return this.handleDomainErrors(() =>
      this.deleteCategoryUseCase.execute(categoryId),
    );
  }

  private async handleDomainErrors<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof CategoryNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
