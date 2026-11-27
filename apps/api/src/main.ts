import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AppConfigService } from './config/config.service.js';
import { Logger as PinoLogger } from 'nestjs-pino';
import { Logger, StandardSchemaValidationPipe, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import compression from "compression"
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const appConfig = app.get(AppConfigService);

  app.useLogger(app.get(PinoLogger))
  const logger = new Logger('Bootstrap')

  app.use(helmet())
  app.enableCors({
    origin: appConfig.app.allowedOrigins?.split(',').map(o => o.trim())
  })
  app.enableCsrfProtection({
    trustedOrigins: appConfig.app.allowedOrigins?.split(',').map(o => o.trim()),
    // exclude: [{ path: '', method: RequestMethod }]
  })

  app.use(compression())

  app.setGlobalPrefix("/api/v1")

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true }
    }),
    new StandardSchemaValidationPipe()
  )

  app.useGlobalFilters(new HttpExceptionFilter())

  app.useGlobalInterceptors(new ResponseInterceptor())

  app.enableShutdownHooks()

  const port = appConfig.app.port;
  await app.listen(port);
  logger.log(`Application running on port ${port} 🚀🚀🚀`);
}
await bootstrap();
