import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const prismaClientPackageJson = require.resolve('@prisma/client/package.json');
const prismaClientDir = path.dirname(prismaClientPackageJson);
const packageNodeModulesDir = path.dirname(path.dirname(prismaClientDir));
const generatedPrismaDir = path.join(packageNodeModulesDir, '.prisma');
const targetPrismaDir = path.join(prismaClientDir, '.prisma');

if (!fs.existsSync(generatedPrismaDir)) {
  throw new Error(`Generated Prisma client directory not found: ${generatedPrismaDir}`);
}

fs.rmSync(targetPrismaDir, { recursive: true, force: true });
fs.cpSync(generatedPrismaDir, targetPrismaDir, { recursive: true });
