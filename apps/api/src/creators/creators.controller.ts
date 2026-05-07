import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';
import { ParseCuidPipe } from '../common/pipes/parse-cuid.pipe';
import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create-creator.dto';
import { CreatorListQueryDto } from './dto/creator-list-query.dto';
import { UpdateCreatorStatusDto } from './dto/update-creator-status.dto';
import { UpdateCreatorDto } from './dto/update-creator.dto';

@ApiTags('Creators')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.OPERATIONS)
@Controller('creators')
export class CreatorsController {
  constructor(private readonly creatorsService: CreatorsService) {}

  @Get()
  @ApiOperation({ summary: 'List creators with search, filters, and pagination' })
  findAll(@Query() query: CreatorListQueryDto) {
    return this.creatorsService.findAll(query);
  }

  @Post()
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Create creator' })
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateCreatorDto) {
    return this.creatorsService.create(user.userId, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get creator details' })
  findOne(@Param('id', ParseCuidPipe) id: string) {
    return this.creatorsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update creator' })
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseCuidPipe) id: string,
    @Body() dto: UpdateCreatorDto
  ) {
    return this.creatorsService.update(user.userId, id, dto);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update creator pipeline status' })
  updateStatus(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseCuidPipe) id: string,
    @Body() dto: UpdateCreatorStatusDto
  ) {
    return this.creatorsService.updateStatus(user.userId, id, dto);
  }
}
