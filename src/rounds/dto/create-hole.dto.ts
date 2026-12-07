import { IsInt, Min } from 'class-validator';

export class HoleDto {
  @IsInt()
  @Min(1)
  number: number;

  @IsInt()
  @Min(1)
  par: number;
}
