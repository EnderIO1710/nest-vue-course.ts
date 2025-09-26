import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponceInterceptor } from './common/interceptors/responce.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import  cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Middlewares:
  /**
   * ! esModuleInterop = true
   * ! https://ru.javascript-typescript.com/?p=100
   * ? Описывает как работает импорт со * и без. 
   */
  app.use(cookieParser());


  // Validators:
  app.useGlobalPipes(new ValidationPipe) // Устанавливает валидацию получаемых данных

  // other:
  app.useGlobalInterceptors(new ResponceInterceptor());
  // app.useGlobalFilters(new AllExceptionsFilter());

  // openAPI
  const config = new DocumentBuilder().setTitle('Nest Course API').setDescription('Автодокументация, пробеум и не жалеем (может быть)').setVersion('1.0.0').build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/docs', app, document);

  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
