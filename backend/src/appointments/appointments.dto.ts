import { IsNotEmpty, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { AppointmentType, AppointmentStatus } from './appointment.entity';

export class CreateAppointmentDto {
  @IsNotEmpty({ message: 'Nome do paciente é obrigatório' })
  patientName: string;

  @IsNotEmpty({ message: 'Data e hora são obrigatórias' })
  dateTime: string;

  @IsNotEmpty({ message: 'Médico é obrigatório' })
  doctor: string;

  @IsEnum(AppointmentType, { message: 'Tipo de consulta inválido' })
  type: AppointmentType;

  @IsOptional()
  notes?: string;
}

export class UpdateAppointmentDto {
  @IsOptional()
  patientName?: string;

  @IsOptional()
  dateTime?: string;

  @IsOptional()
  doctor?: string;

  @IsOptional()
  @IsEnum(AppointmentType)
  type?: AppointmentType;

  @IsOptional()
  @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;

  @IsOptional()
  notes?: string;
}
