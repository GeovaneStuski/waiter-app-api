export class Category {
  constructor(
    private readonly id: string,
    private readonly name: string,
    private readonly icon: string,
    private readonly createdAt: Date,
    private readonly updatedAt: Date | null,
    private readonly disabledAt: Date | null,
  ) {}
}
