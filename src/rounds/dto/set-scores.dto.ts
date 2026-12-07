import { IsArray, IsInt, IsUUID, Min, ValidateNested } from 'class-validator';

import { Type } from 'class-transformer';

export class PlayerScoreDto {
  @IsUUID()
  playerId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HoleScoreDto)
  scores: HoleScoreDto[];
}

export class HoleScoreDto {
  @IsInt()
  @Min(1)
  holeNumber: number;

  @IsInt()
  @Min(1)
  score: number;
}

export class SetScoresDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlayerScoreDto)
  playerScores: PlayerScoreDto[];
}
