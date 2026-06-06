export class Product {
  constructor(
    private readonly id: string,
    private readonly imagePath: string,
    private readonly name: string,
    private readonly description: string,
    private readonly price: number,
    private readonly category: string,
    private readonly ingredients: string[],
    private readonly createdAt: Date,
    private readonly updatedAt: Date | null,
    private readonly disabledAt: Date | null,
  ) {}
}
