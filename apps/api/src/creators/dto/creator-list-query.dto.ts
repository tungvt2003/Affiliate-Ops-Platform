import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreatorPlatform, CreatorStatus } from '@prisma/client';
import { IsEnum, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class CreatorListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: CreatorStatus })
  @IsOptional()
  @IsEnum(CreatorStatus)
  status?: CreatorStatus;

  @ApiPropertyOptional({ enum: CreatorPlatform })
  @IsOptional()
  @IsEnum(CreatorPlatform)
  platform?: CreatorPlatform;
}
