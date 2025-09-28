import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { serve } from 'inngest/express';
import { inngestClient, functions } from './inngest';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useBodyParser('json', { limit: '10mb' });

  app.use(
    '/api/inngest',
    serve({
      client: inngestClient,
      functions,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
