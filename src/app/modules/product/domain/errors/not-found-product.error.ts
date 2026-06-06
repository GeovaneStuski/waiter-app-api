export class NotFoundProduct extends Error {
  constructor(message = 'Product no found') {
    super(message);
    this.name = 'not-found-product';
  }
}
