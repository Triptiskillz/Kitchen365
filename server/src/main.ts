import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // Import ValidationPipe

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configure CORS
  app.enableCors({
    origin: 'http://localhost:3001', // Allow requests from your frontend's origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS', // Specify allowed methods
    credentials: true, // Allow sending credentials (like JWT tokens via Authorization header)
  });

  // Configure global ValidationPipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,              // Strips away properties not defined in DTOs
    transform: true,              // Automatically transforms incoming payload to DTO instance
    forbidNonWhitelisted: true    // Throws an error if non-whitelisted properties are passed
  }));

  // Listen on the port specified by environment variable, or default to 3000
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();