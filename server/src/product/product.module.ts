import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Import TypeOrmModule
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Product } from './product.entity'; // Import your Product entity

@Module({
  imports: [TypeOrmModule.forFeature([Product])], // Register Product entity for this module
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}