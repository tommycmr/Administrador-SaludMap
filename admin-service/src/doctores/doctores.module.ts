import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DoctoresService } from './doctores.service';
import { DoctoresController } from './doctores.controller';
import { Doctor, DoctorSchema } from './schemas/doctor.schema';

@Module({
  imports: [
    // Importamos el schema para que el servicio pueda inyectar el modelo
    MongooseModule.forFeature([{ name: Doctor.name, schema: DoctorSchema }]),
  ],
  controllers: [DoctoresController],
  providers: [DoctoresService],
})
export class DoctoresModule {}
