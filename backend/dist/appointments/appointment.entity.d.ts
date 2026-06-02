import { User } from '../users/user.entity';
export declare enum AppointmentType {
    CLINICA_GERAL = "clinica_geral",
    CARDIOLOGIA = "cardiologia",
    PEDIATRIA = "pediatria",
    DERMATOLOGIA = "dermatologia",
    ORTOPEDIA = "ortopedia"
}
export declare enum AppointmentStatus {
    AGENDADO = "agendado",
    CANCELADO = "cancelado",
    CONCLUIDO = "concluido"
}
export declare class Appointment {
    id: string;
    patientName: string;
    dateTime: Date;
    doctor: string;
    type: AppointmentType;
    status: AppointmentStatus;
    notes: string;
    user: User;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
