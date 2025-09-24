import { Module } from '@nestjs/common';
import { MovieService } from './movie.service';
import { MovieController } from './movie.controller';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { MovieEntitie } from './entities/movie.entitie';
// import { ActorEntity } from 'src/actor/entities/actor.entity';

@Module({
  // imports: [TypeOrmModule.forFeature([MovieEntitie, ActorEntity])],
  controllers: [MovieController],
  providers: [MovieService],
})
export class MovieModule {}
