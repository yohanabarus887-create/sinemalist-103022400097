import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { Film } from './entities/film.entity';

@Injectable()
export class FilmsService {
  constructor(private readonly prisma: PrismaService) {}

  semua(userId: string, ditonton?: string): Promise<Film[]> {
    const status =
      ditonton === 'true'
        ? { sudahDitonton: true }
        : ditonton === 'false'
          ? { sudahDitonton: false }
          : {};
    return this.prisma.film.findMany({
      where: { userId, ...status },
      orderBy: { dibuatPada: 'desc' },
    });
  }

  async satu(userId: string, id: string): Promise<Film> {
    const film = await this.prisma.film.findFirst({ where: { id, userId } });
    if (!film) {
      throw new NotFoundException(`Film dengan id ${id} tidak ditemukan`);
    }
    return film;
  }

  simpan(userId: string, dto: CreateFilmDto): Promise<Film> {
    return this.prisma.film.create({
      data: { ...dto, sudahDitonton: dto.sudahDitonton ?? false, userId },
    });
  }

  async ubah(userId: string, id: string, dto: UpdateFilmDto): Promise<Film> {
    await this.satu(userId, id);
    return this.prisma.film.update({ where: { id }, data: dto });
  }

  async hapus(userId: string, id: string): Promise<Film> {
    await this.satu(userId, id);
    return this.prisma.film.delete({ where: { id } });
  }
}
