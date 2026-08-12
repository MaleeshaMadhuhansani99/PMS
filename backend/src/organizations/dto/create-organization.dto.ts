import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOrganizationDto {
  @IsString()
  @IsNotEmpty()
  name!: string; //class fields are not initialized in the constructor, so TypeScript wants them either initialized or marked as definitely assigned(!).

  @IsString()
  @IsNotEmpty()
  address!: string;

  @IsString()
  @IsNotEmpty()
  province!: string;

  @IsNumber()
  employeeCount!: number;

  @IsEmail()
  adminEmail!: string;
}