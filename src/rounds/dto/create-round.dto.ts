import {
  ArrayMinSize,
  IsArray,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';

import { Hole } from '../interfaces/hole.interface.js';
import { HoleDto } from './create-hole.dto.js';
import { Type } from 'class-transformer';

export class CreateRoundDto {
  @IsString()
  roundName: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsUUID(undefined, { each: true })
  players: string[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => HoleDto)
  holes: Hole[];
}
