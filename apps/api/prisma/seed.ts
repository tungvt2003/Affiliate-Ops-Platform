import bcrypt from 'bcryptjs';
import {
  CampaignCreatorStage,
  CampaignStatus,
  CreatorPlatform,
  CreatorStatus,
  PrismaClient,
  ProductStatus,
  UserRole
} from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@affiliate-ops.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe123!';
  const managerEmail = process.env.SEED_MANAGER_EMAIL ?? 'manager@affiliate-ops.local';
  const managerPassword = process.env.SEED_MANAGER_PASSWORD ?? 'ChangeMe123!';

  const [adminPasswordHash, managerPasswordHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(managerPassword, 10)
  ]);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: 'Platform Admin',
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN
    },
    create: {
      name: 'Platform Admin',
      email: adminEmail,
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN
    }
  });

  await prisma.user.upsert({
    where: { email: managerEmail },
    update: {
      name: 'Ops Manager',
      passwordHash: managerPasswordHash,
      role: UserRole.MANAGER
    },
    create: {
      name: 'Ops Manager',
      email: managerEmail,
      passwordHash: managerPasswordHash,
      role: UserRole.MANAGER
    }
  });

  const creators = await Promise.all([
    prisma.creator.upsert({
      where: {
        platform_handle: {
          platform: CreatorPlatform.TIKTOK,
          handle: '@maya.deals'
        }
      },
      update: {
        name: 'Maya Tran',
        category: 'Beauty',
        status: CreatorStatus.ACTIVE,
        email: 'maya@example.com'
      },
      create: {
        name: 'Maya Tran',
        handle: '@maya.deals',
        platform: CreatorPlatform.TIKTOK,
        category: 'Beauty',
        status: CreatorStatus.ACTIVE,
        email: 'maya@example.com',
        notes: 'Consistent creator with strong conversion on short-form demos.'
      }
    }),
    prisma.creator.upsert({
      where: {
        platform_handle: {
          platform: CreatorPlatform.INSTAGRAM,
          handle: '@kaito.home'
        }
      },
      update: {
        name: 'Kaito Nguyen',
        category: 'Home',
        status: CreatorStatus.CONTACTED
      },
      create: {
        name: 'Kaito Nguyen',
        handle: '@kaito.home',
        platform: CreatorPlatform.INSTAGRAM,
        category: 'Home',
        status: CreatorStatus.CONTACTED,
        phone: '+84 900 111 222',
        notes: 'Best suited for sample-heavy kitchen campaigns.'
      }
    })
  ]);

  const products = await Promise.all([
    prisma.product.upsert({
      where: { sku: 'SERUM-001' },
      update: {
        name: 'Glow Serum',
        price: 24.9,
        cost: 7.5,
        status: ProductStatus.ACTIVE
      },
      create: {
        name: 'Glow Serum',
        sku: 'SERUM-001',
        description: 'Hero product for skincare creators.',
        price: 24.9,
        cost: 7.5,
        status: ProductStatus.ACTIVE
      }
    }),
    prisma.product.upsert({
      where: { sku: 'BLENDER-100' },
      update: {
        name: 'Mini Blender',
        price: 39.0,
        cost: 18.25,
        status: ProductStatus.ACTIVE
      },
      create: {
        name: 'Mini Blender',
        sku: 'BLENDER-100',
        description: 'Compact appliance with strong demo potential.',
        price: 39.0,
        cost: 18.25,
        status: ProductStatus.ACTIVE
      }
    })
  ]);

  const campaign = await prisma.campaign.upsert({
    where: { code: 'Q3-GLOW-LAUNCH' },
    update: {
      name: 'Q3 Glow Launch',
      status: CampaignStatus.ACTIVE,
      defaultCommissionRate: 12.5
    },
    create: {
      name: 'Q3 Glow Launch',
      code: 'Q3-GLOW-LAUNCH',
      description: 'Launch wave focused on skincare creators across short-form channels.',
      status: CampaignStatus.ACTIVE,
      startsAt: new Date('2026-07-01T00:00:00.000Z'),
      endsAt: new Date('2026-08-15T00:00:00.000Z'),
      defaultCommissionRate: 12.5,
      notes: 'Seeded demo campaign for creator attachment and product linking.'
    }
  });

  await prisma.campaignProduct.upsert({
    where: {
      campaignId_productId: {
        campaignId: campaign.id,
        productId: products[0].id
      }
    },
    update: {},
    create: {
      campaignId: campaign.id,
      productId: products[0].id
    }
  });

  await prisma.campaignCreator.upsert({
    where: {
      campaignId_creatorId: {
        campaignId: campaign.id,
        creatorId: creators[0].id
      }
    },
    update: {
      stage: CampaignCreatorStage.AGREED,
      agreedCommissionRate: 14.0
    },
    create: {
      campaignId: campaign.id,
      creatorId: creators[0].id,
      stage: CampaignCreatorStage.AGREED,
      agreedCommissionRate: 14.0,
      note: 'Seeded with elevated commission for demo reconciliation logic.'
    }
  });

  await prisma.auditLog.create({
    data: {
      actorUserId: admin.id,
      entityType: 'seed',
      entityId: campaign.id,
      action: 'seed.completed',
      metadata: {
        creatorsSeeded: creators.length,
        productsSeeded: products.length
      }
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
