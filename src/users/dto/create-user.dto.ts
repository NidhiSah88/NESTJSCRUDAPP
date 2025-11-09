
import { IsString, MaxLength, ArrayNotEmpty, ArrayUnique, IsArray, IsIn } from 'class-validator';
import { roles, groups } from '../data';

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsIn(roles, { each: true })
  roles: string[];

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsIn(groups, { each: true })
  groups: string[];
}






