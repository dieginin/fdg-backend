import { IsBoolean, IsOptional } from 'class-validator';

import { CreatePlayerDto } from './create-player.dto.js';
import { PartialType } from '@nestjs/mapped-types';

export class UpdatePlayerDto extends PartialType(CreatePlayerDto) {
  @IsBoolean()
  @IsOptional()
  //   @ValidateIf((x: UpdatePlayerDto) => !x.fullName)
  isActive?: boolean;
}
