import { Model, Types } from 'mongoose';
import { Category } from '../../../domain/entity/category.entity';
import {
  CategoryRepository,
  CreateCategoryData,
  FindCategoryFilters,
  UpdateCategoryData,
} from '../../../domain/interfaces/category.interface';
import { CategoryPersistence } from '../schemas/category.schema';
import { InjectModel } from '@nestjs/mongoose';
import { CategoryNotFoundError } from '../../../domain/errors/not-found-category.error';
import { Injectable } from '@nestjs/common';

interface PersistedCategoryRecord {
  _id: Types.ObjectId | string;
  name: string;
  icon: string;
  created_at: Date;
  updated_at: Date;
  disabled_at: Date;
}

@Injectable()
export class MongooseCategoryRepository implements CategoryRepository {
  constructor(
    @InjectModel('Category')
    private readonly categoryModel: Model<CategoryPersistence>,
  ) {}
  async findAll({
    limit,
    offset,
    search,
  }: FindCategoryFilters): Promise<Category[]> {
    const categories = await this.categoryModel
      .find({ name: { $regex: search, options: 'i' } })
      .sort({ created_at: -1 })
      .skip(offset)
      .limit(limit)
      .lean<PersistedCategoryRecord[]>();
    return categories.map((category) => this.toDomain(category));
  }

  async findById(categoryId: string): Promise<Category> {
    const category =
      await this.categoryModel.findById<PersistedCategoryRecord>(categoryId);

    if (!category) {
      throw new CategoryNotFoundError();
    }

    return this.toDomain(category);
  }

  async create(data: CreateCategoryData): Promise<Category> {
    const category = new this.categoryModel(this.toPersistence(data));
    await category.save();

    const createdCategory = await this.findById(String(category._id));

    if (!createdCategory) {
      throw new Error('Created Category could not be loaded');
    }

    return createdCategory;
  }
  async update(id: string, data: UpdateCategoryData): Promise<Category | null> {
    const updatedCategory = await this.categoryModel.findByIdAndUpdate(
      { _id: id },
      this.toPersistence(data),
      { new: true },
    );

    if (!updatedCategory) {
      return null;
    }

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const deletedCategory = await this.categoryModel.findByIdAndDelete({
      _id: id,
    });

    return Boolean(deletedCategory);
  }

  private toPersistence(category: CreateCategoryData | UpdateCategoryData) {
    return {
      icon: category.icon,
      name: category.name,
    };
  }

  private toDomain(persistenceCategory: PersistedCategoryRecord): Category {
    return new Category(
      String(persistenceCategory._id),
      persistenceCategory.name,
      persistenceCategory.icon,
      persistenceCategory.created_at,
      persistenceCategory.updated_at,
      persistenceCategory.disabled_at,
    );
  }
}
