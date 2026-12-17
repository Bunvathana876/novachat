import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { User } from './user.interface.js'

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

}
