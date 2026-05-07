import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCreatorDto } from './dto/create-creator.dto';
import { CreatorListQueryDto } from './dto/creator-list-query.dto';
import { UpdateCreatorStatusDto } from './dto/update-creator-status.dto';
import { UpdateCreatorDto } from './dto/update-creator.dto';

@Injectable()
export class CreatorsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService
  ) {}

  async findAll(query: CreatorListQueryDto) {
    const where: Prisma.CreatorWhereInput = {
      status: query.status,
      platform: query.platform,
      OR: query.search
        ? [
            { name: { contains: query.search, mode: 'insensitive' } },
            { handle: { contains: query.search, mode: 'insensitive' } },
            { category: { contains: query.search, mode: 'insensitive' } }
          ]
        : undefined
    };

    const [items, total] = await Promise.all([
      this.prisma.creator.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize
      }),
      this.prisma.creator.count({ where })
    ]);

    return {
      items,
      total,
      page: query.page,
      pageSize: query.pageSize
    };
  }

  async create(actorUserId: string, dto: CreateCreatorDto) {
    const creator = await this.prisma.creator.create({
      data: dto
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'creator',
      entityId: creator.id,
      action: 'creator.created',
      metadata: {
        status: creator.status,
        platform: creator.platform
      }
    });

    return creator;
  }

  async findOne(id: string) {
    const creator = await this.prisma.creator.findUnique({
      where: { id },
      include: {
        campaigns: {
          include: {
            campaign: true
          }
        }
      }
    });

    if (!creator) {
      throw new NotFoundException('Creator not found.');
    }

    return creator;
  }

  async update(actorUserId: string, id: string, dto: UpdateCreatorDto) {
    await this.ensureExists(id);

    const creator = await this.prisma.creator.update({
      where: { id },
      data: dto
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'creator',
      entityId: creator.id,
      action: 'creator.updated',
      metadata: dto as Prisma.InputJsonValue
    });

    return creator;
  }

  async updateStatus(actorUserId: string, id: string, dto: UpdateCreatorStatusDto) {
    await this.ensureExists(id);

    const creator = await this.prisma.creator.update({
      where: { id },
      data: {
        status: dto.status
      }
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'creator',
      entityId: creator.id,
      action: 'creator.status_updated',
      metadata: {
        status: dto.status
      }
    });

    return creator;
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.creator.findUnique({
      where: { id },
      select: { id: true }
    });

    if (!exists) {
      throw new NotFoundException('Creator not found.');
    }
  }
}
