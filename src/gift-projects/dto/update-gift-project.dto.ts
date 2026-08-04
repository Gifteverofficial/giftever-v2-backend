import {
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateGiftProjectDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3000)
  message?: string;
  @IsOptional()
@IsString()
@IsIn([
  'MIDNIGHT_LUXURY',
  'ROYAL_GOLD',
  'SAPPHIRE_GLOW',
  'MINIMAL_PREMIUM',
])
theme?: string;
@IsOptional()
@IsString()
@IsIn([
  'FADE_REVEAL',
  'GOLDEN_CURTAIN',
  'FLOATING_LIGHTS',
  'CINEMATIC_ZOOM',
])
entryStyle?: string;
@IsOptional()
@IsString()
@IsIn([
  'GOLDEN_CONFETTI',
  'LUXURY_FIREWORKS',
  'HEART_GLOW',
  'CINEMATIC_FADE_OUT',
])
endingStyle?: string;
@IsOptional()
@IsString()
@IsIn([
  'LUXURY_PIANO',
  'EMOTIONAL_ORCHESTRA',
  'CINEMATIC_AMBIENT',
  'UPLOADED',
])
music?: string;
}