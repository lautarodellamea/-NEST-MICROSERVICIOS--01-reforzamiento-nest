interface UpdateWithOptions {
  name?: string;
  description?: string;
  price?: number;
}

export class Product {
  // id: number;
  // name: string;
  // description?: string;
  // price: number;

  constructor(
    public id: string,
    public name: string,
    public description: string,
    public price: number,
  ) {}

  // Con una base de datos esto no sería necesario
  updateWith({ name, description, price }: UpdateWithOptions) {
    this.name = name ?? this.name;
    this.description = description ?? this.description;
    this.price = price ?? this.price;
  }
}
