import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class LoginRequest {
  @ApiProperty({
    description: 'Почтовый адресс',
    example: 'anton@an.ton',
  })
  @IsString({message: "Почта должно быть строкой"})
  @IsNotEmpty({message:"Почта обязательно для заполнения"})
  @IsEmail({}, {message:'Некоректный формат электронной почты'})
  email: string

  @ApiProperty({
      description: 'Пароль',
      example: 'anton123456',
      minLength: 6,
      maxLength: 128
    })
  @IsString({message: "Пароль должно быть строкой"})
  @IsNotEmpty({message:"Пароль обязательно для заполнения"})
  @MinLength(6, {message:'Пароль должен быть больше 6 символов'})
  @MaxLength(128, {message: 'Пароль не может быть больше 128 символов'})
  password: string  
}