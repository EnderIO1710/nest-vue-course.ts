import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponceInterceptor } from './common/interceptors/responce.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe) // Устанавливает валидацию получаемых данных

  app.useGlobalInterceptors(new ResponceInterceptor());
  // app.useGlobalFilters(new AllExceptionsFilter());


  const config = new DocumentBuilder().setTitle('Nest Course API').setDescription('Автодокументация, пробеум и не жалеем (может быть)').setVersion('1.0.0').build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/docs', app, document);

  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
