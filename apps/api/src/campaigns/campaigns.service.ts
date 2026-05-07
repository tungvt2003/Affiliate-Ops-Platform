import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { ProductsService } from '../products/products.service';
import { AttachCampaignCreatorDto } from './dto/attach-campaign-creator.dto';
import { CampaignListQueryDto } from './dto/campaign-list-query.dto';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignCreatorDto } from './dto/update-campaign-creator.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly productsService: ProductsService,
    private readonly auditLogsService: AuditLogsService
  ) {}

  async findAll(query: CampaignListQueryDto) {
    const where: Prisma.CampaignWhereInput = {
      status: query.status,
      OR: query.search
        ? [
            { name: { contains: query.search, mode: 'insensitive' } },
            { code: { contains: query.search, mode: 'insensitive' } }
          ]
        : undefined
    };

    const [items, total] = await Promise.all([
      this.prisma.campaign.findMany({
        where,
        include: {
          _count: {
            select: {
              creators: true,
              products: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize
      }),
      this.prisma.campaign.count({ where })
    ]);

    return {
      items,
      total,
      page: query.page,
      pageSize: query.pageSize
    };
  }

  async create(actorUserId: string, dto: CreateCampaignDto) {
    await this.ensureProductsExist(dto.productIds);

    const campaign = await this.prisma.campaign.create({
      data: {
        name: dto.name,
        code: dto.code,
        description: dto.description,
        status: dto.status,
        startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined,
        endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
        notes: dto.notes,
        defaultCommissionRate: dto.defaultCommissionRate,
        products: dto.productIds?.length
          ? {
              createMany: {
                data: dto.productIds.map((productId) => ({ productId }))
              }
            }
          : undefined
      },
      include: this.detailInclude
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'campaign',
      entityId: campaign.id,
      action: 'campaign.created',
      metadata: {
        status: campaign.status,
        productIds: dto.productIds ?? []
      }
    });

    return campaign;
  }

  async findOne(id: string) {
    const campaign = await this.prisma.campaign.findUnique({
      where: { id },
      include: this.detailInclude
    });

    if (!campaign) {
      throw new NotFoundException('Campaign not found.');
    }

    return campaign;
  }

  async update(actorUserId: string, id: string, dto: UpdateCampaignDto) {
    await this.ensureExists(id);

    if (dto.productIds) {
      await this.ensureProductsExist(dto.productIds);
    }

    const campaign = await this.prisma.$transaction(async (tx) => {
      if (dto.productIds) {
        await tx.campaignProduct.deleteMany({
          where: { campaignId: id }
        });
      }

      return tx.campaign.update({
        where: { id },
        data: {
          name: dto.name,
          code: dto.code,
          description: dto.description,
          status: dto.status,
          startsAt: dto.startsAt ? new Date(dto.startsAt) : dto.startsAt,
          endsAt: dto.endsAt ? new Date(dto.endsAt) : dto.endsAt,
          notes: dto.notes,
          defaultCommissionRate: dto.defaultCommissionRate,
          products: dto.productIds?.length
            ? {
                createMany: {
                  data: dto.productIds.map((productId) => ({ productId }))
                }
              }
            : undefined
        },
        include: this.detailInclude
      });
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'campaign',
      entityId: campaign.id,
      action: 'campaign.updated',
      metadata: {
        ...dto,
        startsAt: dto.startsAt,
        endsAt: dto.endsAt
      } as Prisma.InputJsonValue
    });

    return campaign;
  }

  async attachCreator(actorUserId: string, campaignId: string, dto: AttachCampaignCreatorDto) {
    await this.ensureExists(campaignId);
    await this.ensureCreatorExists(dto.creatorId);

    const campaignCreator = await this.prisma.campaignCreator.create({
      data: {
        campaignId,
        creatorId: dto.creatorId,
        stage: dto.stage,
        agreedCommissionRate: dto.agreedCommissionRate,
        note: dto.note
      },
      include: {
        creator: true,
        campaign: true
      }
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'campaign_creator',
      entityId: campaignCreator.id,
      action: 'campaign.creator_attached',
      metadata: {
        campaignId,
        creatorId: dto.creatorId,
        stage: dto.stage
      }
    });

    return campaignCreator;
  }

  async updateCampaignCreator(
    actorUserId: string,
    campaignId: string,
    campaignCreatorId: string,
    dto: UpdateCampaignCreatorDto
  ) {
    await this.ensureExists(campaignId);

    const existing = await this.prisma.campaignCreator.findFirst({
      where: {
        id: campaignCreatorId,
        campaignId
      }
    });

    if (!existing) {
      throw new NotFoundException('Campaign creator link not found.');
    }

    const campaignCreator = await this.prisma.campaignCreator.update({
      where: { id: campaignCreatorId },
      data: dto,
      include: {
        creator: true,
        campaign: true
      }
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'campaign_creator',
      entityId: campaignCreator.id,
      action: 'campaign.creator_updated',
      metadata: dto as Prisma.InputJsonValue
    });

    return campaignCreator;
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.campaign.findUnique({
      where: { id },
      select: { id: true }
    });

    if (!exists) {
      throw new NotFoundException('Campaign not found.');
    }
  }

  private async ensureCreatorExists(creatorId: string) {
    const exists = await this.prisma.creator.findUnique({
      where: { id: creatorId },
      select: { id: true }
    });

    if (!exists) {
      throw new NotFoundException('Creator not found.');
    }
  }

  private async ensureProductsExist(productIds?: string[]) {
    if (!productIds?.length) {
      return;
    }

    const total = await this.productsService.countByIds(productIds);

    if (total !== productIds.length) {
      throw new BadRequestException('One or more product IDs are invalid.');
    }
  }

  private get detailInclude() {
    return {
      creators: {
        include: {
          creator: true
        }
      },
      products: {
        include: {
          product: true
        }
      }
    } as const;
  }
}
