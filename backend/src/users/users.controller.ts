import {
  Controller,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Patch,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import type { User } from './user.interface.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  // Find All User
  @Get()
  findAll(): User[] {
    return this.userService.findAll();
  }

  // Find All User the Online
  @Get('online')
  findOnline(): User[] {
    return this.userService.findOnline();
  }

  // Find All User that offline
  @Get('offline')
  findOffline(): User[] {
    return this.userService.findOffline();
  }

  // Count All User
  @Get('count')
  countAll(): { total: number } {
    return this.userService.countAll();
  }

  // user statistics
  @Get('stats')
  getStats() {
    return this.userService.getStats();
  }

  // Controller Update User
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): User {
    return this.userService.update(id, updateUserDto);
  }

  // Create the New User
  @Post()
  create(@Body() createUserDto: CreateUserDto): User {
    return this.userService.create(createUserDto);
  }

  // Find User By ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): User {
    return this.userService.findOne(id);
  }

  // Find User By
  @Get('username/:username')
  searchUsername(@Param('username') username: string) {
    return this.userService.searchUsername(username);
  }

  // Delete User
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): User {
    return this.userService.remove(id);
  }


}
