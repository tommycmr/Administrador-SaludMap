import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DoctorDocument = HydratedDocument<Doctor>;

@Schema({ timestamps: true }) // timestamps añade createdAt y updatedAt automáticamente
export class Doctor {
  @Prop()
  nombre: string;

  @Prop()
  apellido: string;

  @Prop()
  especialidad: string;

  @Prop()
  telefono?: string;

  @Prop()
  lugarDeTrabajo?: string;
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);
