import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS pour permettre les requêtes depuis le frontend
  app.enableCors({
    origin: [
      process.env.FRONTEND_URL || 'http://localhost:3000',
      process.env.FRONTEND_PROD_URL || 'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:5173',
      'https://frontend-2wcxk01am-alains-projects-9dd030b8.vercel.app',
      /\.vercel\.app$/, // Autoriser tous les sous-domaines Vercel
    ],
    credentials: true,
  });

  // Validation globale des DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Préfixe global pour toutes les routes
  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3002;
  await app.listen(port);

  console.log(`\n🚀 Backend Cloud lancé sur http://localhost:${port}`);
  console.log(`📊 API disponible sur http://localhost:${port}/api\n`);
}
bootstrap();
