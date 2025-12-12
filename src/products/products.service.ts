import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as Uuidv4 } from 'uuid';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  // a modo de ejmplo no usaremos base de datos, sino un array en memoria
  private product: Product[] = [];

  create(createProductDto: CreateProductDto) {
    const { name, description, price } = createProductDto;

    const newProduct = new Product(
      Uuidv4(), // generamos un id aleatorio
      name,
      description,
      price,
    );

    this.product.push(newProduct);
    return newProduct;
  }

  findAll() {
    return this.product;
  }

  findOne(id: string) {
    const product = this.product.find((p) => p.id === id);

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    const { name, description, price } = updateProductDto;

    const product = this.findOne(id);

    product.updateWith({ name, description, price });

    return product;
  }

  remove(id: string): Product {
    const product = this.findOne(id);
    this.product = this.product.filter((product) => product.id !== id);
    return product;
  }
}
