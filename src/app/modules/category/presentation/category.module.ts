import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CategorySchema } from '../infra/persistence/schemas/category.schema';
import { CategoryController } from './controllers/category.controller';
import { MongooseCategoryRepository } from '../infra/persistence/repositories/mongoose-category.repository';
import {
  CATEGORY_REPOSITORY,
  CategoryRepository,
} from '../domain/interfaces/category.interface';
import { FindAllCategoriesUseCase } from '../domain/use-cases/find-all-categories.use-case';
import { CreateCategoryUseCase } from '../domain/use-cases/create-category.use-case';
import { DeleteCategoryUseCase } from '../domain/use-cases/delete-category.use-case';
import { FindCategoryUseCase } from '../domain/use-cases/find-category-by-id.use-case';
import { UpdateCategoryUseCase } from '../domain/use-cases/update-category.use-case';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Category', schema: CategorySchema }]),
  ],
  controllers: [CategoryController],
  providers: [
    MongooseCategoryRepository,
    {
      provide: CATEGORY_REPOSITORY,
      useExisting: MongooseCategoryRepository,
    },
    {
      provide: FindAllCategoriesUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new FindAllCategoriesUseCase(categoryRepository),
      inject: [CATEGORY_REPOSITORY],
    },
    {
      provide: CreateCategoryUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new CreateCategoryUseCase(categoryRepository),
      inject: [CATEGORY_REPOSITORY],
    },
    {
      provide: DeleteCategoryUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new DeleteCategoryUseCase(categoryRepository),
      inject: [CATEGORY_REPOSITORY],
    },
    {
      provide: FindCategoryUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new FindCategoryUseCase(categoryRepository),
      inject: [CATEGORY_REPOSITORY],
    },
    {
      provide: UpdateCategoryUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new UpdateCategoryUseCase(categoryRepository),
      inject: [CATEGORY_REPOSITORY],
    },
  ],
})
export class CategoryModule {}
