import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import type { User } from './user.interface.js';
import type { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
  private nextId = 4;
  private readonly users: User[] = [
    {
          id: 1,
          username: 'alex',
          displayName: 'Alex Morgan',
          isOnline: true,
        },
        {
          id: 2,
          username: 'sarah',
          displayName: 'Sarah Kim',
          isOnline: true,
        },
        {
          id: 3,
          username: 'james',
          displayName: 'James Lee',
          isOnline: false,
        },
  ];

  // Create New User
  create(CreateUserDto: CreateUserDto): User {
    const exists = this.users.some(
      user => user.username === CreateUserDto.username
    );

    if (exists) {
      throw new ConflictException(
        'Username already exists'
      );
    }
    const newUser: User = {
      id: this.nextId++,
      username: CreateUserDto.displayName,
      displayName: CreateUserDto.displayName,
      isOnline: false,
    };

    this.users.push(newUser);

    return newUser;
  }

  // Count All User
  countAll(): {total: number}{
    return {
      total: this.users.length,
    }
  }

  // Find All User
  findAll(): User[] {
    return this.users;
  }
  // Find Online User
  findOnline(): User[]{
    return this.users.filter((users) => users.isOnline);
  }
  // Find Offline User
  findOffline(): User[]{
    return this.users.filter((users) => !users.isOnline);
  }
  // Find User by ID
  findOne(id: number): User{
    const users = this.users.find(
      user => user.id === id
    );

    if (!users) {
      throw new NotFoundException('User not found')
    }
    return users;
  }
}
