import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() //? Это нужно, чтобы в каждой сущности не вызывать импорт PrismaService для работы с базой данных
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
