import { ApiProperty } from "@nestjs/swagger"

// Это то, что может прийти в ответах на методах /login, /register, /refresh
export class AuthResponse {

  @ApiProperty({
    description: 'JWT access token',
    example: 'eyJhbGciOiJIUzI1NiI...'
  })
  accessToken: String;
}