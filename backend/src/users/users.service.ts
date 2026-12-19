import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import type { User } from './user.interface.js';
import type { CreateUserDto } from './dto/create-user.dto.js';
import type { UpdateUserDto } from './dto/update-user.dto.js';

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
      (user) => user.username === CreateUserDto.username,
    );

    if (exists) {
      throw new ConflictException('Username already exists');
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

  // Update User
  update(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);

    const { username, displayName } = updateUserDto;

    if (username === undefined && displayName === undefined) {
      throw new BadRequestException('Provide at least one field to update');
    }

    if (username !== undefined) {
      const exists = this.users.some(
        (u) => u.username === username && u.id !== id,
      );

      if (exists) {
        throw new ConflictException('Username already exists');
      }

      user.username = username;
    }

    if (displayName !== undefined) {
      user.displayName = displayName;
    }

    return user;
  }

  // Count All User
  countAll(): { total: number } {
    return {
      total: this.users.length,
    };
  }

  // Find All User
  findAll(): User[] {
    return this.users;
  }
  // Find Online User
  findOnline(): User[] {
    return this.users.filter((users) => users.isOnline);
  }
  // Find Offline User
  findOffline(): User[] {
    return this.users.filter((users) => !users.isOnline);
  }
  // Find User by ID
  findOne(id: number): User {
    const users = this.users.find((user) => user.id === id);

    if (!users) {
      throw new NotFoundException('User not found');
    }
    return users;
  }

  // Search Username
  searchUsername(username: string): User[] {
    const matchedUsers = this.users.filter((u) =>
      u.username.toLowerCase().includes(username.toLowerCase()),
    );
    if (matchedUsers.length === 0) {
      throw new NotFoundException('Username not found');
    }
    return matchedUsers;
  }

  // Remove User
  remove(id: number): User {
    const user = this.findOne(id);

    const index = this.users.findIndex((user) => user.id === id);

    this.users.splice(index, 1);

    return user;
  }

  // User statistics
  getStats() {
    const totalUser = this.users.length;
    const onlineUser = this.users.filter((u) => u.isOnline).length;
    const offlineUsers = totalUser - onlineUser;

    return {
      totalUser,
      onlineUser,
      offlineUsers,
    };
  }
}
