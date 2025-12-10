import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Налаштування Swagger (документації)
  const config = new DocumentBuilder()
    .setTitle('Kernel IoT API')
    .setDescription('Система моніторингу агро-датчиків')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Доступ буде за адресою /api

  await app.listen(3000);
}
bootstrap();