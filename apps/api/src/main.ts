import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AppConfigService } from './config/config.service.js';
import { PinoLogger } from 'nestjs-pino';
import { Logger } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const appConfig = app.get(AppConfigService);

  app.useLogger(app.get(PinoLogger))
  const logger = new Logger('Bootstrap')

  app.use(helmet())
  app.enableCors({
    origin: appConfig.app.allowedOrigins?.split(',').map(o => o.trim())
  })

  const port = appConfig.app.port;
  await app.listen(port);
  logger.log(`Application running on port ${port} 🚀🚀🚀`);
}
await bootstrap();
