import { Transform } from "class-transformer";
import {IsOptional, IsString, MaxLength, MinLength, IsNotEmpty, IsEmail, Matches, IsStrongPassword, IsArray, ArrayNotEmpty, IsEnum } from "class-validator";
import { Prisma } from '@prisma/client';
import { ApiProperty } from "@nestjs/swagger";


export class CreateAuthDTO {
    @Transform(({ value }) => value.toLowerCase())
    @IsNotEmpty()
    @IsEmail()
    @IsString()
    @ApiProperty()
    readonly email: string;

    @IsString()
    @MaxLength(50)
    @MinLength(3)
    @ApiProperty()
    readonly name: string;

    @IsStrongPassword({
        minLength: 6,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })
    @ApiProperty({example: 'ZjhWIuPzxhJyMrc4NYJIWg=='})
    readonly password: string;
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly roles: string;


}

export class LoginDTO {
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly name: string;
    @IsNotEmpty()
    @ApiProperty({example: 'ZjhWIuPzxhJyMrc4NYJIWg=='})
    readonly password: string;

}