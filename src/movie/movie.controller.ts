import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { MovieService } from './movie.service';
// import { MovieDto, updateIsPublicDto } from './dto/movie.dto';

@Controller('movie') // http://127.0.0.1:3000/movie/
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  // @Get()
  // findAll() {
  //   return this.movieService.findAll()
  // }

  // @Get(':id')
  // findById(@Param('id') id: string) {
  //   return this.movieService.findById(id)
  // }

  // @Post()
  // create(@Body() dto: MovieDto) {
  //   return this.movieService.create(dto)
  // }

  // @Put(':id')
  // update(@Param('id') id: string, @Body() dto: MovieDto) {
  //   return this.movieService.update(id, dto)
  // }

  // @Patch(':id')
  // patchUpdate(@Param('id') id: string, @Body() dto: updateIsPublicDto) {
  //   return this.movieService.updateIsPublic(id, dto)
  // }

  // @Delete(':id')
  // delete(@Param('id') id: string) {
  //   return this.movieService.delete(id)
  // }
}
