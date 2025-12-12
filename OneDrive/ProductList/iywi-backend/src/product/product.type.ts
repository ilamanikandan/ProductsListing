export class ProductType {
  private _id?: string;
  private _name: string;
  private _description: string;
  private _price: number;
  private _image: string;
  private _details: string[];
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(params: {
    id?: string;
    name: string;
    description: string;
    price: number;
    image: string;
    details: string[];
    createdAt: Date;
    updatedAt: Date;
  }) {
    this._id = params.id;
    this._name = params.name;
    this._description = params.description;
    this._price = params.price;
    this._image = params.image;
    this._details = params.details;
    this._createdAt = params.createdAt;
    this._updatedAt = params.updatedAt;
  }

  get id(): string | undefined {
    return this._id;
  }
  set id(value: string | undefined) {
    this._id = value;
  }

  get name(): string {
    return this._name;
  }
  set name(value: string) {
    this._name = value;
  }

  get description(): string {
    return this._description;
  }
  set description(value: string) {
    this._description = value;
  }

  get price(): number {
    return this._price;
  }
  set price(value: number) {
    this._price = value;
  }

  get image(): string {
    return this._image;
  }
  set image(value: string) {
    this._image = value;
  }

  get details(): string[] {
    return this._details;
  }
  set details(value: string[]) {
    this._details = value;
  }

  get createdAt(): Date {
    return this._createdAt;
  }
  set createdAt(value: Date) {
    this._createdAt = value;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }
  set updatedAt(value: Date) {
    this._updatedAt = value;
  }
}

export class FindProductSpecs {
  private _productId?: string;
  private _productIds?: string[];

  get productId() {
    return this._productId;
  }
  get productIds() {
    return this._productIds;
  }

  setProductId(value: string) {
    this._productId = value;
    return this;
  }

  setProductIds(value: string[]) {
    this._productIds = value;
    return this;
  }
}
