import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client/extension';

/*
? OnModuleInit/OnModuleDestroy - классы для подключение/откличения базы данных
*/
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  //? Коннект
  async onModuleInit() {
    await this.$connect()
  }
  //? Дисконнект
  async onModuleDestroy() {
    await this.$disconnect()
  }
}
