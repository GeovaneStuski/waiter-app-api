import { beforeEach, afterEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { INestApplication } from '@nestjs/common';
import type { App } from 'supertest/types';
import { createTestingApp } from './helpers/create-testing-app';
import { clearDatabase } from './helpers/mongo-test';

interface AuthResponseBody {
  accessToken: string;
  refreshToken: string;
}

describe('Auth flows (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createTestingApp();
  });

  afterEach(async () => {
    await clearDatabase();
    if (app) {
      await app.close();
    }
  });

  it('denies access to protected routes without a bearer token', async () => {
    const response = await request(app.getHttpServer()).get('/ingredient');

    expect(response.status).toBe(401);
  });

  it('logs in with the seeded user and allows access to protected routes', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'admin@test.com',
        password: '123456',
      });
    const loginBody = loginResponse.body as AuthResponseBody;

    expect(loginResponse.status).toBe(201);
    expect(loginBody.accessToken).toBeTypeOf('string');
    expect(loginBody.refreshToken).toBeTypeOf('string');

    const protectedResponse = await request(app.getHttpServer())
      .get('/ingredient')
      .set('Authorization', `Bearer ${loginBody.accessToken}`);

    expect(protectedResponse.status).toBe(200);
    expect(protectedResponse.body).toEqual([]);
  });

  it('refreshes and then invalidates the session on logout', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'admin@test.com',
        password: '123456',
      });
    const loginBody = loginResponse.body as AuthResponseBody;

    const refreshResponse = await request(app.getHttpServer())
      .post('/auth/refresh')
      .send({
        refreshToken: loginBody.refreshToken,
      });
    const refreshBody = refreshResponse.body as AuthResponseBody;

    expect(refreshResponse.status).toBe(201);
    expect(refreshBody.accessToken).toBeTypeOf('string');
    expect(refreshBody.refreshToken).toBeTypeOf('string');

    const logoutResponse = await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Authorization', `Bearer ${refreshBody.accessToken}`);

    expect(logoutResponse.status).toBe(201);

    const reusedRefreshResponse = await request(app.getHttpServer())
      .post('/auth/refresh')
      .send({
        refreshToken: refreshBody.refreshToken,
      });

    expect(reusedRefreshResponse.status).toBe(401);
  });
});
