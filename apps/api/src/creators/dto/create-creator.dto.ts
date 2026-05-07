import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreatorPlatform, CreatorStatus } from '@prisma/client';
import { IsEmail, IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCreatorDto {
  @ApiProperty()
  @IsString()
  @MaxLength(120)
  name!: string;

  @ApiProperty({ example: '@maya.deals' })
  @IsString()
  @MaxLength(120)
  handle!: string;

  @ApiProperty({ enum: CreatorPlatform })
  @IsEnum(CreatorPlatform)
  platform!: CreatorPlatform;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(120)
  category?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ enum: CreatorStatus, default: CreatorStatus.LEAD })
  @IsOptional()
  @IsEnum(CreatorStatus)
  status?: CreatorStatus;
}
