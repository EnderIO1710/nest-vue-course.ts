import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponceInterceptor } from './common/interceptors/responce.interceptor';

import  cookieParser from 'cookie-parser';
import { setupSwagger } from './utils/swagger.util';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  
  // Middlewares:
  /**
   * ! esModuleInterop = true
   * ! https://ru.javascript-typescript.com/?p=100
   * ? Описывает как работает импорт со * и без. 
   */
  app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')));


  // Validators:
  app.useGlobalPipes(new ValidationPipe({transform: true})) // Устанавливает валидацию получаемых данных

  // other:
  app.useGlobalInterceptors(new ResponceInterceptor());
  setupSwagger(app);

  // app.enableCors({
  //   origin: config.getOrThrow<string>('ALLOWED_ORIGIN'),
  //   credentials: true,
  //   exposedHeaders: ['set-cookie']
  // })
  app.enableCors();
  await app.listen(config.getOrThrow<number>('APPLICATION_PORT') ?? 9999);
}
bootstrap();
