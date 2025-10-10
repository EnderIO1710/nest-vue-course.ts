import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { MovieDto, updateIsPublicDto } from './dto/movie.dto';
import { Movie } from '@prisma/client';


@Injectable()
export class MovieService {

  constructor(
    private readonly prismaService: PrismaService
  ) {}

  async findAll() {
    return await this.prismaService.movie.findMany({
      where: {
        isAvailable: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        title: true,
        id: true,
        actors: {
          select:{
            id: true,
            name: true
          },
        },
      }
    });
  }

  async findById(id: string): Promise<Movie> {
    const movie = await this.prismaService.movie.findUnique({
      where: {
        id,
      },
      include: {
        actors: true,
      },
    });

    if(!movie || !movie.isAvailable) throw new NotFoundException('Фильма нет');

    return movie;
  }

  /*
    dto: CreateMovieDto - Данные прошедшие валидацию
    Затем используется MovieEntitie Для записи в описанную таблицу
  */
  async create(dto: MovieDto):Promise<Movie> {
    const {title, releaseYear, actorIds} = dto;

    const actors = await this.prismaService.actor.findMany({
      where: {
        id: {in:actorIds}
      },
    });

    if (!actors || !actors.length)
      throw new NotFoundException('asd')

    const movie = await this.prismaService.movie.create({
      data: {
        title,
        releaseYear,
        actors: {
          connect: actors.map((actor) => ({
            id: actor.id
          })),
        },
      },
    });

    return movie
  }

  async update(id: string, dto: MovieDto):Promise<Boolean> {
    const movie = await this.findById(id); // Проверка по ид

    await this.prismaService.movie.update({
      where: {
        id: movie.id,
      },
      data: {
        title: dto.title,
        releaseYear: dto.releaseYear,
      }
    }); // сейф в бд

    return true;
  }

  // async updateIsPublic(id: string, dto: updateIsPublicDto): Promise<MovieEntitie> {
  //   const movie = await this.findById(id);

  //   Object.assign(movie, dto);
  
  //   await this.movieRepository.save(movie);

  //   return movie;
  // }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);
    
    await this.prismaService.movie.delete({
      where: {
        id,
      },
    });

    return movie.id;
  }
}
