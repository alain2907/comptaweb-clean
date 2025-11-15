import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule.forRoot());

  // CORS pour permettre les requêtes depuis le frontend
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:5173',
      'https://compta-france.vercel.app', // URL production Comptabilité France
      'https://gestion.vercel.app', // URL production gestion (ancien)
      /\.vercel\.app$/, // Autoriser tous les sous-domaines Vercel (previews, etc.)
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Length'],
    maxAge: 600,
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
