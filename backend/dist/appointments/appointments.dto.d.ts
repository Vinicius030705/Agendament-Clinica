import { AppointmentType, AppointmentStatus } from './appointment.entity';
export declare class CreateAppointmentDto {
    patientName: string;
    dateTime: string;
    doctor: string;
    type: AppointmentType;
    notes?: string;
}
export declare class UpdateAppointmentDto {
    patientName?: string;
    dateTime?: string;
    doctor?: string;
    type?: AppointmentType;
    status?: AppointmentStatus;
    notes?: string;
}
