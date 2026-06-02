import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto, UpdateAppointmentDto } from './appointments.dto';
import { User } from '../users/user.entity';
export declare class AppointmentsController {
    private service;
    constructor(service: AppointmentsService);
    findAll(user: User, status?: string, doctor?: string): Promise<import("./appointment.entity").Appointment[]>;
    findOne(id: string, user: User): Promise<import("./appointment.entity").Appointment>;
    create(dto: CreateAppointmentDto, user: User): Promise<import("./appointment.entity").Appointment>;
    update(id: string, dto: UpdateAppointmentDto, user: User): Promise<import("./appointment.entity").Appointment>;
    remove(id: string, user: User): Promise<import("./appointment.entity").Appointment>;
}
