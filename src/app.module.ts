import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SensorsModule } from './sensors/sensors.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',      // Це ми вказали в docker-compose
      password: 'password',  // Це теж
      database: 'iot_db',    // І це
      autoLoadEntities: true,
      synchronize: true,     // Автоматично створить таблиці (тільки для розробки!)
    }),
    SensorsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}