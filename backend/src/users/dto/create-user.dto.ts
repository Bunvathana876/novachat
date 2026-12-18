import { from } from "rxjs";
import { IsString, Length, Matches, } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @Length(3, 20)
  @Matches(/^[a-z0-9_]+$/)
  username!: string;

  @IsString()
  @Length(2, 50)
  @Matches(/\S/)
  displayName!: string;
}
