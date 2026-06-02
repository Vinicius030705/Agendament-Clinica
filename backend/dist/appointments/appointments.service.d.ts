import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { User } from '../users/user.entity';
import { CreateAppointmentDto, UpdateAppointmentDto } from './appointments.dto';
export declare class AppointmentsService {
    private repo;
    constructor(repo: Repository<Appointment>);
    findAll(user: User, status?: string, doctor?: string): Promise<Appointment[]>;
    findOne(id: string, user: User): Promise<Appointment>;
    create(dto: CreateAppointmentDto, user: User): Promise<Appointment>;
    update(id: string, dto: UpdateAppointmentDto, user: User): Promise<Appointment>;
    remove(id: string, user: User): Promise<Appointment>;
}
