import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('admin', 10);
  await prisma.user.upsert({
    where: { email: 'admin' },
    update: {
      name: 'Admin',
      passwordHash,
      role: Role.ADMIN,
      isActive: true
    },
    create: {
      name: 'Admin',
      email: 'admin',
      passwordHash,
      role: Role.ADMIN
    }
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
