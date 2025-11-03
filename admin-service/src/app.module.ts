import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DoctoresModule } from './doctores/doctores.module';

@Module({
  imports: [
    // Establecemos la conexión con la base de datos MongoDB
    // Usamos las credenciales que definimos en el docker-compose.yml
    MongooseModule.forRoot('mongodb://admin:123456@localhost:27017/adminSaludMap?authSource=admin'),
    DoctoresModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
