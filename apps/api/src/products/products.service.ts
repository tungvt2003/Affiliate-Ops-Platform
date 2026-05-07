import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductListQueryDto } from './dto/product-list-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService
  ) {}

  async findAll(query: ProductListQueryDto) {
    const where: Prisma.ProductWhereInput = {
      status: query.status,
      OR: query.search
        ? [
            { name: { contains: query.search, mode: 'insensitive' } },
            { sku: { contains: query.search, mode: 'insensitive' } }
          ]
        : undefined
    };

    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize
      }),
      this.prisma.product.count({ where })
    ]);

    return {
      items,
      total,
      page: query.page,
      pageSize: query.pageSize
    };
  }

  async create(actorUserId: string, dto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: dto
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'product',
      entityId: product.id,
      action: 'product.created',
      metadata: {
        status: product.status,
        sku: product.sku
      }
    });

    return product;
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        campaigns: {
          include: {
            campaign: true
          }
        }
      }
    });

    if (!product) {
      throw new NotFoundException('Product not found.');
    }

    return product;
  }

  async update(actorUserId: string, id: string, dto: UpdateProductDto) {
    await this.ensureExists(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: dto
    });

    await this.auditLogsService.record({
      actorUserId,
      entityType: 'product',
      entityId: product.id,
      action: 'product.updated',
      metadata: dto as Prisma.InputJsonValue
    });

    return product;
  }

  countByIds(ids: string[]) {
    return this.prisma.product.count({
      where: {
        id: {
          in: ids
        }
      }
    });
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.product.findUnique({
      where: { id },
      select: { id: true }
    });

    if (!exists) {
      throw new NotFoundException('Product not found.');
    }
  }
}
