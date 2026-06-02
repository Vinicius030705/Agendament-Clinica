import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from './appointment.entity';
import { User, UserRole } from '../users/user.entity';
import { CreateAppointmentDto, UpdateAppointmentDto } from './appointments.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private repo: Repository<Appointment>,
  ) {}

  findAll(user: User, status?: string, doctor?: string) {
    const query = this.repo.createQueryBuilder('a').leftJoinAndSelect('a.user', 'u');
    if (user.role !== UserRole.ADMIN) {
      query.where('a.userId = :userId', { userId: user.id });
    }
    if (status) query.andWhere('a.status = :status', { status });
    if (doctor) query.andWhere('a.doctor LIKE :doctor', { doctor: `%${doctor}%` });
    return query.orderBy('a.dateTime', 'ASC').getMany();
  }

  async findOne(id: string, user: User) {
    const a = await this.repo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Agendamento não encontrado');
    if (user.role !== UserRole.ADMIN && a.userId !== user.id) {
      throw new ForbiddenException('Sem permissão para acessar este agendamento');
    }
    return a;
  }

  async create(dto: CreateAppointmentDto, user: User) {
    const a = this.repo.create({ ...dto, userId: user.id });
    return this.repo.save(a);
  }

  async update(id: string, dto: UpdateAppointmentDto, user: User) {
    const a = await this.findOne(id, user);
    Object.assign(a, dto);
    return this.repo.save(a);
  }

  async remove(id: string, user: User) {
    const a = await this.findOne(id, user);
    return this.repo.remove(a);
  }
}
