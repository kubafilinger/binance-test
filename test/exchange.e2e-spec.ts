import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { setupServer } from 'msw/node';
import { response, response, rest } from 'msw';

const server = setupServer(
  rest.get('https://api.binance.com/api/v3/klines', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        [
          1617273600000,      // Open time
          "58712.00",         // Open price
          "58900.00",         // High price
          "58600.00",         // Low price
          "58800.00",         // Close price
          "123.456",          // Volume
          1617277199999,      // Close time
          "7265432.123",      // Quote asset volume
          7890,               // Number of trades
          "67.89",            // Taker buy base asset volume
          "456789.123",       // Taker buy quote asset volume
          "0"                 // Ignore
        ],
        [
          1766606400000,
          "87566.07000000",
          "87679.05000000",
          "87516.77000000",
          "87556.20000000",
          "186.42889000",
          1766609999999,
          "16332848.80862270",
          45765,
          "79.25343000",
          "6943025.77654920",
          "0"
      ]
      ]),
    );
  }),
);

describe('Exchange controller (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(() => server.listen());

  afterEach(() => server.resetHandlers());

  afterAll(() => server.close());

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/exchange/historical-data/analyze (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/exchange/historical-data/analyze')
      .expect(200)
      
    expect(response.body).toEqual({"averagePrice":73178.1,"maxPrice":87679.05,"minPrice":58600})
  });
});
