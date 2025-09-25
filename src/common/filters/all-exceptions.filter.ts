import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, Logger } from "@nestjs/common";
import type { Response } from "express";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  // При выводи ошибки указывает кто выдал исключение
  private readonly logger = new Logger(AllExceptionsFilter.name)

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();

    // Получение ответа, принадлежит респонс.экспресу для типизации
    const responce = ctx.getResponse() as Response;

    const status = exception instanceof HttpException ? exception.getStatus(): 500;
    const message = exception instanceof HttpException ? exception.message : 'А хуй знает, нет сообщения';

    this.logger.error(message)

    responce.status(status).json({
      status,
      message,
      timestamp: new Date().toISOString(),
      path: ctx.getRequest().url,
    })
  }
}