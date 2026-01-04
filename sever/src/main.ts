import { NestFactory } from '@nestjs/core';

// Polyfill global.crypto for Node 18 environments that don't expose it globally
import * as nodeCrypto from 'crypto';
if (!(global as any).crypto) {
  (global as any).crypto = nodeCrypto;
}

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
