const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const films = require('../src/films.json');

const prisma = new PrismaClient();

// Akun demo untuk mencoba aplikasi di komputer sendiri.
const USERNAME = process.env.SEED_USERNAME ?? 'yohana';
const PASSWORD = process.env.SEED_PASSWORD ?? 'sinemalist123';

async function main() {
  const user = await prisma.user.upsert({
    where: { username: USERNAME },
    update: {},
    create: {
      username: USERNAME,
      passwordHash: await bcrypt.hash(PASSWORD, 10),
    },
  });

  // Film lama dari Tugas 10 (dititipkan migrasi ke akun "pemilik-lama") dipindahkan ke akun demo.
  const pindah = await prisma.film.updateMany({
    where: { userId: 'pemilik-lama' },
    data: { userId: user.id },
  });
  await prisma.user.deleteMany({ where: { id: 'pemilik-lama' } });
  if (pindah.count > 0) console.log(`${pindah.count} film lama dipindahkan ke akun ${USERNAME}`);

  for (const film of films) {
    const data = { ...film, userId: user.id };
    await prisma.film.upsert({
      where: { id: film.id },
      update: data,
      create: data,
    });
  }
  console.log(`Seed selesai: akun ${USERNAME} dengan ${films.length} film`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
