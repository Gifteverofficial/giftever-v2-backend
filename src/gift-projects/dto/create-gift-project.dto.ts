import {
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateGiftProjectDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsString()
  @IsNotEmpty()
  senderName: string;

  @IsString()
  @IsNotEmpty()
  receiverName: string;
}