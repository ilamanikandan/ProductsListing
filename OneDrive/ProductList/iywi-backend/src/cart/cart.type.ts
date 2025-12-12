export class CartItemType {
  private _id: string;
  private _productId: string;
  private _name: string;
  private _price: number;
  private _image: string;
  private _quantity: number;

  constructor(params: {
    id: string;
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
  }) {
    this._id = params.id;
    this._productId = params.productId;
    this._name = params.name;
    this._price = params.price;
    this._image = params.image;
    this._quantity = params.quantity;
  }

  get id(): string {
    return this._id;
  }
  get productId(): string {
    return this._productId;
  }
  get name(): string {
    return this._name;
  }
  get price(): number {
    return this._price;
  }
  get image(): string {
    return this._image;
  }
  get quantity(): number {
    return this._quantity;
  }
  set quantity(value: number) {
    this._quantity = value;
  }

  get totalPrice(): number {
    return this._price * this._quantity;
  }
}

export class CartType {
  private _userId: string;
  private _Data: CartItemType[];
  private _updatedAt: Date;

  constructor(params: {
    userId: string;
    Data: CartItemType[];
    updatedAt: Date;
  }) {
    this._userId = params.userId;
    this._Data = params.Data;
    this._updatedAt = params.updatedAt;
  }

  get userId(): string {
    return this._userId;
  }
  get Data(): CartItemType[] {
    return this._Data;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }
  set updatedAt(value: Date) {
    this._updatedAt = value;
  }

  get totalItems(): number {
    return this._Data.reduce((total, item) => total + item.quantity, 0);
  }

  get totalPrice(): number {
    return this._Data.reduce((total, item) => total + item.totalPrice, 0);
  }

  addItem(newItem: CartItemType): void {
    const existingItem = this._Data.find(
      (item) => item.productId === newItem.productId,
    );
    if (existingItem) {
      existingItem.quantity += newItem.quantity;
    } else {
      this._Data.push(newItem);
    }
    this._updatedAt = new Date();
  }

  updateItemQuantity(productId: string, quantity: number): void {
    const item = this._Data.find((item) => item.productId === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
      }
      this._updatedAt = new Date();
    }
  }

  removeItem(productId: string): void {
    this._Data = this._Data.filter((item) => item.productId !== productId);
    this._updatedAt = new Date();
  }

  clearCart(): void {
    this._Data = [];
    this._updatedAt = new Date();
  }

  getItem(productId: string): CartItemType | undefined {
    return this._Data.find((item) => item.productId === productId);
  }
}
