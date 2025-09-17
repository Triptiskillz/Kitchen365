// src/product/product.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm'; // Corrected import
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductSearchDto } from './dto/product-search.dto'; // Import search DTO

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  async findAll(searchDto: ProductSearchDto= {}): Promise<Product[]> {
    const where: any = {};

    if (searchDto.name) {
      where.name = Like(`%${searchDto.name}%`);
    }
    if (searchDto.description) {
      where.description = Like(`%${searchDto.description}%`);
    }
    if (searchDto.minPrice !== undefined && searchDto.maxPrice !== undefined) {
      where.price = Between(searchDto.minPrice, searchDto.maxPrice);
    } else if (searchDto.minPrice !== undefined) {
      where.price = MoreThanOrEqual(searchDto.minPrice);
    } else if (searchDto.maxPrice !== undefined) {
      where.price = LessThanOrEqual(searchDto.maxPrice);
    }

    return this.productRepository.find({ where });
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productRepository.preload({
      id: id,
      ...updateProductDto,
    });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return this.productRepository.save(product);
  }

  async remove(id: string): Promise<void> {
    const result = await this.productRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }
}