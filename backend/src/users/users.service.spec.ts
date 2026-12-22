import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all users', () => {
    expect(service.findAll()).toHaveLength(3);
  });

  it('should find a user by ID', () => {
    const user = service.findOne(1);

    expect(user.username).toBe('alex');
  });

  it('should reject a missing user', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });

  it('should create a new user', () => {
    const user = service.create({
      username: 'nova',
      displayName: 'Nova Developer',
    });

    expect(user.username).toBe('nova');
    expect(user.isOnline).toBe(false);
    expect(service.findAll()).toHaveLength(4);
  });

  it('should reject duplicate usernames', () => {
    expect(() =>
      service.create({
        username: 'alex',
        displayName: 'Another Alex',
      }),
    ).toThrow(ConflictException);
  });

  it('should update a user', () => {
    const user = service.update(1, {
      displayName: 'Alex Developer',
    });

    expect(user.displayName).toBe('Alex Developer');
    expect(user.username).toBe('alex');
  });

  it('should delete a user', () => {
    service.remove(2);

    expect(service.findAll()).toHaveLength(2);

    expect(() => service.findOne(2)).toThrow(NotFoundException);
  });

  it('should return online users', () => {
    expect(service.findOnline()).toHaveLength(2);
  });

  it('should return offline users', () => {
    expect(service.findOffline()).toHaveLength(1);
  });

  it('should return user stats', () => {
    const stats = service.getStats();

    expect(stats).toMatchObject({
      totalUser: 3,
      onlineUser: 2,
      offlineUsers: 1,
    });
  });

  it('should find a user by username', () => {
    const users = service.searchUsername('alex');

    expect(users).toHaveLength(1);
    expect(users[0].id).toBe(1);
    expect(users[0].username).toBe('alex');
  });

  it('should reject updating a nonexistent user', () => {
    expect(() =>
      service.update(999, {
        displayName: 'Ghost User',
      }),
    ).toThrow(NotFoundException);
  });

  it('should reject updating to a duplicate username', () => {
    expect(() =>
      service.update(2, {
        username: 'alex',
      }),
    ).toThrow(ConflictException);
  });

  it('should reject deleting a user twice', () => {
    service.remove(2);

    expect(() => service.remove(2)).toThrow(NotFoundException);
  });
});
