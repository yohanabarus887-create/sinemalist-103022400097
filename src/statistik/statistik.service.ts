import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatistikService {
  constructor(private readonly prisma: PrismaService) {}

  async films(userId: string, minRating?: string) {
    const batas = minRating === undefined ? undefined : Number(minRating);
    const filterRating =
      batas === undefined || Number.isNaN(batas)
        ? { userId }
        : { userId, rating: { gte: batas } };

    const [total, sudah, rata, perGenre] = await Promise.all([
      this.prisma.film.count({ where: filterRating }),
      this.prisma.film.count({
        where: { ...filterRating, sudahDitonton: true },
      }),
      this.prisma.film.aggregate({
        where: filterRating,
        _avg: { rating: true },
      }),
      this.prisma.film.groupBy({
        by: ['genre'],
        where: filterRating,
        _count: { _all: true },
        orderBy: { genre: 'asc' },
      }),
    ]);

    const rataRating = rata._avg.rating;
    return {
      minRating: batas === undefined || Number.isNaN(batas) ? null : batas,
      totalFilm: total,
      sudahDitonton: sudah,
      belumDitonton: total - sudah,
      rataRataRating:
        rataRating === null ? null : Number(rataRating.toFixed(2)),
      perGenre: perGenre.map((g) => ({
        genre: g.genre,
        jumlah: g._count._all,
      })),
    };
  }
}
