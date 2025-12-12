import { Config } from '@config';
import * as AllErrors from '@error';
import { HttpException, ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';
import { MainModule } from './main.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(MainModule);

  // Enable CORS
  app.enableCors();

  // API versioning
  app.enableVersioning({
    type: VersioningType.URI,
    // defaultVersion: '1',
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      exceptionFactory: (errors) => {
        return new HttpException(
          {
            status: 400,
            message: 'Validation Error',
            errors: errors
              .filter(
                (error) =>
                  error.contexts && Object.values(error.contexts).length > 0,
              )
              .map((error) =>
                Object.values(error.contexts!).map((c) => c['appError']),
              )
              .reduce((aggr, curr) => {
                return aggr.concat(curr);
              }, []),
          },
          400,
        );
      },
    }),
  );

  // Serve static files from uploads directory
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Swagger documentation
  const swaggerBuilder = new DocumentBuilder()
    .addBearerAuth()
    .setTitle('Starter API')
    .setDescription('Open API documentation for Starter project')
    .setExternalDoc('Download JSON version', '/api-json')
    .setVersion('1.0');
  const swaggerConfig = swaggerBuilder.build();
  const document = SwaggerModule.createDocument(app, swaggerConfig, {
    extraModels: [...Object.values(AllErrors)],
  });
  SwaggerModule.setup('api', app, document);

  // Start the application
  await app.listen(Config.Server.Port);
}
bootstrap();
