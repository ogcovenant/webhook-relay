import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { createOpenApiDocument } from '../config/swagger.config.js';

async function generateOpenApi() {
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });

  app.setGlobalPrefix('/api/v1');

  const document = createOpenApiDocument(app);
  const outputPath = resolve(process.cwd(), '../../docs/openapi.json');

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify(document, null, 2)}\n`, 'utf-8');

  await app.close();
  console.log(`OpenAPI specification generated at ${outputPath}`);
}

await generateOpenApi();
