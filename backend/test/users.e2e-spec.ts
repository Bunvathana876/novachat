import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';

describe('Users API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /users', async () => {
    const response = await request(app.getHttpServer())
      .get('/users')
      .expect(200);

    expect(response.body).toHaveLength(3);
  });

  it('GET /users/1', async () => {
    const response = await request(app.getHttpServer())
      .get('/users/1')
      .expect(200);

    expect(response.body.username).toBe('alex');
  });

  it('GET /users/999 should return 404', async () => {
    await request(app.getHttpServer()).get('/users/999').expect(404);
  });

  it('GET /users/abc should return 400', async () => {
    await request(app.getHttpServer()).get('/users/abc').expect(400);
  });

  it('POST /users should create a user', async () => {
    const response = await request(app.getHttpServer())
      .post('/users')
      .send({
        username: 'nova',
        displayName: 'Nova Developer',
      })
      .expect(201);

    expect(response.body.username).toBe('nova');
    expect(response.body.isOnline).toBe(false);
  });

  it('POST /users should reject invalid input', async () => {
    await request(app.getHttpServer())
      .post('/users')
      .send({
        username: 'a',
        displayName: '',
      })
      .expect(400);
  });

  it('POST /users should reject duplicates', async () => {
    await request(app.getHttpServer())
      .post('/users')
      .send({
        username: 'alex',
        displayName: 'Another Alex',
      })
      .expect(409);
  });

  it('PATCH /users/1 should update a user', async () => {
    const response = await request(app.getHttpServer())
      .patch('/users/1')
      .send({
        displayName: 'Alex Developer',
      })
      .expect(200);

    expect(response.body.displayName).toBe('Alex Developer');

    expect(response.body.username).toBe('alex');
  });

  it('DELETE /users/2 should remove a user', async () => {
    await request(app.getHttpServer()).delete('/users/2').expect(200);

    await request(app.getHttpServer()).get('/users/2').expect(404);
  });

  it('DELETE /users/999 should return 404', async () => {
    await request(app.getHttpServer()).delete('/users/999').expect(404);
  });
});
