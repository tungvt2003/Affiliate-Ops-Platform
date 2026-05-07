import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CampaignCreatorStage } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class AttachCampaignCreatorDto {
  @ApiProperty()
  @IsString()
  creatorId!: string;

  @ApiPropertyOptional({ enum: CampaignCreatorStage, default: CampaignCreatorStage.INVITED })
  @IsOptional()
  @IsEnum(CampaignCreatorStage)
  stage?: CampaignCreatorStage;

  @ApiPropertyOptional({ example: 14 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  agreedCommissionRate?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  note?: string;
}
