import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, type AuthRequest } from '../auth/auth.guard';
import { StatistikService } from './statistik.service';

@Controller('statistik')
@UseGuards(AuthGuard)
export class StatistikController {
  constructor(private readonly statistikService: StatistikService) {}

  @Get('films')
  films(@Req() req: AuthRequest, @Query('minRating') minRating?: string) {
    return this.statistikService.films(req.user.sub, minRating);
  }
}
