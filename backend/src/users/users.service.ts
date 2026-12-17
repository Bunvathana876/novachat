import { Injectable } from '@nestjs/common';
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
  findOnline(): User[]{
    return this.users.filter((users) => users.isOnline);
  }
}
