import { Controller, Body, Get, Param, ParseIntPipe, Post} from '@nestjs/common';
import { UsersService } from './users.service.js';
import type { User } from './user.interface.js'
import { CreateUserDto } from './dto/create-user.dto.js';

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

  @Get('count')
  countAll(): {total: number}{
    return this.userService.countAll();
  }

  @Post()
  create(
      @Body() createUserDto: CreateUserDto
  ): User {
    return this.userService.create(createUserDto);
    }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,

  ): User {
    return this.userService.findOne(id);
  }

}
