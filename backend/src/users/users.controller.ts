import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import type { User } from './user.interface.js'

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UsersService,
  ) {}

  @Get()
  findAll(): User[] {
    return this.userService.findAll();
  }

  @Get('online')
  findOnline(): User[]{
    return this.userService.findOnline()
  }

  @Get('offline')
  findOffline(): User[]{
    return this.userService.findOffline();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,

  ): User {
    return this.userService.findOne(id);
  }

}
