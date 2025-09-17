// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { UserModule } from './user/user.module'; // Import UserModule
import { AuthModule } from './auth/auth.module'; // Import AuthModule
import { Product } from './product/product.entity'; // Make sure this is imported
import { User } from './user/user.entity'; // Make sure this is imported

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'password',
      database: 'mydatabase',
      entities: [Product, User], // Add User entity here
      synchronize: true,
      logging: false,
    }),
    ProductModule,
    UserModule, // Add UserModule
    AuthModule, // Add AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}