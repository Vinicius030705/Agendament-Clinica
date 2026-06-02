import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

export enum AppointmentType {
  CLINICA_GERAL = 'clinica_geral',
  CARDIOLOGIA = 'cardiologia',
  PEDIATRIA = 'pediatria',
  DERMATOLOGIA = 'dermatologia',
  ORTOPEDIA = 'ortopedia',
}

export enum AppointmentStatus {
  AGENDADO = 'agendado',
  CANCELADO = 'cancelado',
  CONCLUIDO = 'concluido',
}

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  patientName: string;

  @Column()
  dateTime: Date;

  @Column()
  doctor: string;

  @Column({ type: 'varchar' })
  type: AppointmentType;

  @Column({ type: 'varchar', default: AppointmentStatus.AGENDADO })
  status: AppointmentStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @ManyToOne(() => User, (user) => user.appointments, { eager: true })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
