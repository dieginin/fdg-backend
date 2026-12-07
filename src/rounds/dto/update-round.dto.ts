import { PartialType } from '@nestjs/mapped-types';
import { CreateRoundDto } from './create-round.dto.js';

export class UpdateRoundDto extends PartialType(CreateRoundDto) {}
