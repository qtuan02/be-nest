import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  try {
    // Create sample users
    const hashedPassword = await bcrypt.hash('Password123!', 10);

    // Check if users exist, if not create them
    const existingUser1 = await prisma.user.findUnique({
      where: { email: 'admin@example.com' },
    });

    if (!existingUser1) {
      const user1 = await prisma.user.create({
        data: {
          email: 'admin@example.com',
          name: 'Admin User',
          password: hashedPassword,
        },
      });
      console.log('Created admin user:', user1.email);
    } else {
      console.log('Admin user already exists');
    }

    const existingUser2 = await prisma.user.findUnique({
      where: { email: 'user@example.com' },
    });

    if (!existingUser2) {
      const user2 = await prisma.user.create({
        data: {
          email: 'user@example.com',
          name: 'Regular User',
          password: hashedPassword,
        },
      });
      console.log('Created regular user:', user2.email);
    } else {
      console.log('Regular user already exists');
    }

    console.log('Seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
    console.log('Note: MongoDB may require replica set for transactions.');
    console.log('For development, you can skip seeding or configure MongoDB replica set.');
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

