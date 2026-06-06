import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  CreateIngredientData,
  FindIngredientFilters,
  IngredientRepository,
  UpdateIngredientData,
} from '../../../domain/interfaces/ingredient-repository.interface';
import { IngredientPersistence } from '../schemas/ingredient.schema';
import { Ingredient } from '../../../domain/entities/ingredient.entity';

interface PersistedIngredientRecord {
  _id: Types.ObjectId | string;
  icon: string;
  name: string;
  created_at: Date;
  disabled_at: Date | null;
  updated_at: Date | null;
}

@Injectable()
export class MongooseIngredientRepository implements IngredientRepository {
  constructor(
    @InjectModel('Ingredient')
    private readonly ingredienModel: Model<IngredientPersistence>,
  ) {}

  async findAll(filters: FindIngredientFilters): Promise<Ingredient[]> {
    const ingredients = await this.ingredienModel
      .find({
        name: { $regex: filters.search, $options: 'i' },
      })
      .sort({ created_at: -1 })
      .skip(filters.offset)
      .limit(filters.limit)
      .lean<PersistedIngredientRecord[]>();

    return ingredients.map((ingredient) => this.toDomain(ingredient));
  }

  async findById(id: string): Promise<Ingredient | null> {
    const ingredient = await this.ingredienModel
      .findOne({ _id: id })
      .lean<PersistedIngredientRecord | null>();

    if (!ingredient) {
      return null;
    }

    return this.toDomain(ingredient);
  }

  async create(data: CreateIngredientData): Promise<Ingredient> {
    const ingredient = new this.ingredienModel(this.toPersistenceData(data));
    await ingredient.save();

    const createdIngredient = await this.findById(String(ingredient._id));

    if (!createdIngredient) {
      throw new Error('Created ingredient could not be loaded');
    }

    return createdIngredient;
  }

  async update(
    id: string,
    data: UpdateIngredientData,
  ): Promise<Ingredient | null> {
    const updatedIngredient = await this.ingredienModel.findOneAndUpdate(
      { _id: id },
      this.toPersistenceData(data),
      { returnDocument: 'after' },
    );

    if (!updatedIngredient) {
      return null;
    }

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const deletedIngredient = await this.ingredienModel.findOneAndDelete({
      _id: id,
    });

    return Boolean(deletedIngredient);
  }

  private toPersistenceData(
    data: CreateIngredientData | UpdateIngredientData,
  ): {
    icon: string;
    name: string;
  } {
    return {
      icon: data.icon,
      name: data.name,
    };
  }

  private toDomain(ingredient: PersistedIngredientRecord): Ingredient {
    return new Ingredient(
      String(ingredient._id),
      ingredient.icon,
      ingredient.name,
      ingredient.created_at,
      ingredient.updated_at,
      ingredient.disabled_at,
    );
  }
}
