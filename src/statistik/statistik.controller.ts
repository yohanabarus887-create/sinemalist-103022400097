import { Controller, Get, Query } from '@nestjs/common';
import { StatistikService } from './statistik.service';

@Controller('statistik')
export class StatistikController {
  constructor(private readonly statistikService: StatistikService) {}

  @Get('films')
  films(@Query('minRating') minRating?: string) {
    return this.statistikService.films(minRating);
  }
}
