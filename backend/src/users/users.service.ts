import { Injectable, NotFoundException } from '@nestjs/common';
import type { User } from './user.interface.js';

@Injectable()
export class UsersService {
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
