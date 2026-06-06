export class InvalidOrderProductsError extends Error {
  constructor(message = 'One or more products were not found') {
    super(message);
    this.name = 'InvalidOrderProductsError';
  }
}
