const { PrismaClient } = require('@prisma/client');
const films = require('../src/films.json');

const prisma = new PrismaClient();

async function main() {
  for (const film of films) {
    await prisma.film.upsert({
      where: { id: film.id },
      update: film,
      create: film,
    });
  }
  console.log(`Seed selesai: ${films.length} film`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
