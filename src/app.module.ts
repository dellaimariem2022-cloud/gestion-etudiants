
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EtudiantsModule } from './etudiants/etudiants.module.js';
import { CoursModule } from './cours/cours.module.js';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module.js';

@Module({
  imports: [
    // Charger les variables du fichier .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Connexion à PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<string>('DB_PORT')),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),

        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    EtudiantsModule,

    CoursModule,

    CoursEtudiantModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
