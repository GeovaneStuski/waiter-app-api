export class Ingredient {
  constructor(
    public readonly id: string,
    public readonly icon: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date | null,
    public readonly disabledAt: Date | null,
  ) {}
}
