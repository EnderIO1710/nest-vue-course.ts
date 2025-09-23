import { IsBoolean, IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";

export class MovieDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1888)
  @Max(new Date().getFullYear())
  releaseYear: number;
}

export class updateIsPublicDto {
  @IsNotEmpty()
  @IsBoolean()
  isPublic: boolean
}