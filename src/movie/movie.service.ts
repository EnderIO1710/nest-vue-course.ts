import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { MovieEntitie } from './entities/movie.entitie';
// import { In, Repository } from 'typeorm';
// import { MovieDto, updateIsPublicDto } from './dto/movie.dto';
// import { ActorEntity } from 'src/actor/entities/actor.entity';

@Injectable()
export class MovieService {
  // constructor(
  //   @InjectRepository(MovieEntitie) 
  //   private readonly movieRepository: Repository<MovieEntitie>,

  //   @InjectRepository(ActorEntity) 
  //   private readonly actorRepository: Repository<ActorEntity>,
  // ) {}

  // async findAll(): Promise<MovieEntitie[]> {
  //   return await this.movieRepository.find({
  //     // where: {
  //     //   isAvailable: true
  //     // },
  //     // order: {
  //     //   createdAt: 'desc'
  //     // },
  //   });
  // }

  // async findById(id: string): Promise<MovieEntitie> {
  //   const movie = await this.movieRepository.findOne({
  //     where: {
  //       id,
  //     },
  //     relations: ['actors'],
  //   });

  //   if(!movie) throw new NotFoundException('Фильма нет');

  //   return movie;
  // }

  // /*
  //   dto: CreateMovieDto - Данные прошедшие валидацию
  //   Затем используется MovieEntitie Для записи в описанную таблицу
  // */
  // async create(dto: MovieDto):Promise<MovieEntitie> {
  //   const {title, releaseYear, actorIds} = dto;

  //   const actors = await this.actorRepository.find({
  //     where: {
  //       id: In(actorIds)
  //     }
  //   });

  //   if (!actors || !actors.length)
  //     throw new NotFoundException('asd')

  //   const movie = this.movieRepository.create({
  //     title,
  //     releaseYear,
  //     actors,
  //   });

  //   return await this.movieRepository.save(movie);
  // }

  // async update(id: string, dto: MovieDto):Promise<Boolean> {
  //   const movie = await this.findById(id); // Проверка по ид

  //   Object.assign(movie, dto); 

  //   await this.movieRepository.save(movie); // сейф в бд

  //   return true;
  // }

  // async updateIsPublic(id: string, dto: updateIsPublicDto): Promise<MovieEntitie> {
  //   const movie = await this.findById(id);

  //   Object.assign(movie, dto);
  
  //   await this.movieRepository.save(movie);

  //   return movie;
  // }

  // async delete(id: string): Promise<string> {
  //   const movie = await this.findById(id);
    
  //   await this.movieRepository.remove(movie);

  //   return movie.id;
  // }
}
