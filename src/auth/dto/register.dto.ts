import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class RegisterRequest {
  @IsString({message: "Имя должно быть строкой"})
  @IsNotEmpty({message:"Имя обязательно для заполнения"})
  @MaxLength(50, {message:'Имя не должно превышать 50 символов'})
  username: string

  @IsString({message: "Почта должно быть строкой"})
  @IsNotEmpty({message:"Почта обязательно для заполнения"})
  @IsEmail({}, {message:'Некоректный формат электронной почты'})
  email: string

  @IsString({message: "Пароль должно быть строкой"})
  @IsNotEmpty({message:"Пароль обязательно для заполнения"})
  @MinLength(6, {message:'Пароль должен быть больше 6 символов'})
  @MaxLength(128, {message: 'Пароль не может быть больше 128 символов'})
  password: string
}