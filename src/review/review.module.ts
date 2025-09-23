import { Module } from '@nestjs/common';
import { ReviewService } from './review.service';
import { ReviewController } from './review.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewEntity } from './entity/review.entity';
import { MovieService } from 'src/movie/movie.service';
import { MovieEntitie } from 'src/movie/entities/movie.entitie';

@Module({
  imports: [TypeOrmModule.forFeature([ReviewEntity, MovieEntitie])],
  controllers: [ReviewController],
  providers: [ReviewService, MovieService],
})
export class ReviewModule {}
