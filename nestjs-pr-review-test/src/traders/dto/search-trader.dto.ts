import { IsNotEmpty, IsString } from 'class-validator';

export class SearchTraderDto {
  @IsNotEmpty()
  @IsString()
  keyword: string;
}