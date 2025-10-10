import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post, Put } from '@nestjs/common';
import { MovieService } from './movie.service';
import { MovieDto, updateIsPublicDto } from './dto/movie.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Movie')
@Controller('movie') // http://127.0.0.1:3000/movie/
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @ApiOperation({
    summary: 'Получить фильмы',
    description: 'Возвращает список фильмов'
  })
  @Get()
  findAll() {
    return this.movieService.findAll()
  }

  @ApiOperation({
    summary: 'Получить фильм по id',
    description: 'Возвращает информацию о фильме'
  })
  // @ApiParam({ name: 'id', type: 'string', description: 'id фильма'})
  @ApiResponse({ status: HttpStatus.OK, description: 'Фильм найден'})
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Фильм не найден'})
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.movieService.findById(id)
  }

  @Post()
  create(@Body() dto: MovieDto) {
    return this.movieService.create(dto)
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: MovieDto) {
    return this.movieService.update(id, dto)
  }

  // @Patch(':id')
  // patchUpdate(@Param('id') id: string, @Body() dto: updateIsPublicDto) {
  //   return this.movieService.updateIsPublic(id, dto)
  // }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.movieService.delete(id)
  }
}
