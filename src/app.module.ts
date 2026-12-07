import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { PlayersModule } from './players/players.module.js';
import { RoundsModule } from './rounds/rounds.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      autoLoadEntities: true,
      database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      password: process.env.DB_PASSWORD,
      port: Number(process.env.DB_PORT),
      synchronize: process.env.NODE_ENV === 'development',
      type: 'postgres',
      username: process.env.DB_USERNAME,
      migrationsRun: process.env.NODE_ENV !== 'development',
      migrations: ['dist/migrations/*.js'],
    }),
    PlayersModule,
    RoundsModule,
  ],
})
export class AppModule {}
