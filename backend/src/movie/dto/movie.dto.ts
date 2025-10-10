import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsInt, IsNotEmpty, IsString, IsUUID, Max, Min } from "class-validator";

export class MovieDto {
  @ApiProperty({
    description: 'Название фильма',
    example: 'SavenUp'
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Год релиза',
    example: '2004',
    type: Number,
  })
  @IsNotEmpty()
  @IsInt()
  @Min(1888)
  @Max(new Date().getFullYear())
  releaseYear: number;

  @ApiPropertyOptional({
    description: 'Ид автора',
    example: '48bfb25f-c7f6-467d-b4ea-d4c311f50138',
    type: String
  })
  @IsArray()
  @IsUUID('4', { each: true })
  actorIds?: string[];
}

export class updateIsPublicDto {
  @IsNotEmpty()
  @IsBoolean()
  isPublic: boolean
}