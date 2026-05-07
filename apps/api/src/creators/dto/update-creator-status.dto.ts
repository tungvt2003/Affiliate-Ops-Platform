import { ApiProperty } from '@nestjs/swagger';
import { CreatorStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateCreatorStatusDto {
  @ApiProperty({ enum: CreatorStatus })
  @IsEnum(CreatorStatus)
  status!: CreatorStatus;
}
