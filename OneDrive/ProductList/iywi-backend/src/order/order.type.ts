export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export class OrderItemType {
  private _productId: string;
  private _name: string;
  private _price: number;
  private _image: string;
  private _quantity: number;

  constructor(params: {
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
  }) {
    this._productId = params.productId;
    this._name = params.name;
    this._price = params.price;
    this._image = params.image;
    this._quantity = params.quantity;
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

  get totalPrice(): number {
    return this._price * this._quantity;
  }
}

export class OrderType {
  private _id?: string;
  private _userId: string;
  private _items: OrderItemType[];
  private _totalAmount: number;
  private _status: OrderStatus;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(params: {
    id?: string;
    userId: string;
    items: OrderItemType[];
    totalAmount: number;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this._id = params.id;
    this._userId = params.userId;
    this._items = params.items;
    this._totalAmount = params.totalAmount;
    this._status = params.status;
    this._createdAt = params.createdAt;
    this._updatedAt = params.updatedAt;
  }

  get id(): string | undefined {
    return this._id;
  }
  get userId(): string {
    return this._userId;
  }
  get items(): OrderItemType[] {
    return this._items;
  }
  get totalAmount(): number {
    return this._totalAmount;
  }
  get status(): OrderStatus {
    return this._status;
  }
  get createdAt(): Date {
    return this._createdAt;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }

  set status(value: OrderStatus) {
    this._status = value;
  }
  set updatedAt(value: Date) {
    this._updatedAt = value;
  }

  get itemCount(): number {
    return this._items.reduce((total, item) => total + item.quantity, 0);
  }

  markAsConfirmed(): void {
    this._status = OrderStatus.CONFIRMED;
    this._updatedAt = new Date();
  }

  markAsCompleted(): void {
    this._status = OrderStatus.COMPLETED;
    this._updatedAt = new Date();
  }

  markAsCancelled(): void {
    this._status = OrderStatus.CANCELLED;
    this._updatedAt = new Date();
  }
}
