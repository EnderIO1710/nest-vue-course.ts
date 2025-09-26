import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponceInterceptor } from './common/interceptors/responce.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import  cookieParser from 'cookie-parser';
import { setupSwagger } from './utils/swagger.util';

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
  setupSwagger(app);
  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
