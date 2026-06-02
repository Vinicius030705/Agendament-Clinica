import { Appointment } from '../appointments/appointment.entity';
export declare enum UserRole {
    ADMIN = "admin",
    USER = "user"
}
export declare enum UserStatus {
    PENDING = "pending",
    APPROVED = "approved"
}
export declare class User {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
    status: UserStatus;
    appointments: Appointment[];
    createdAt: Date;
    updatedAt: Date;
}
