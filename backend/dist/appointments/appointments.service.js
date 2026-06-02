"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const appointment_entity_1 = require("./appointment.entity");
const user_entity_1 = require("../users/user.entity");
let AppointmentsService = class AppointmentsService {
    constructor(repo) {
        this.repo = repo;
    }
    findAll(user, status, doctor) {
        const query = this.repo.createQueryBuilder('a').leftJoinAndSelect('a.user', 'u');
        if (user.role !== user_entity_1.UserRole.ADMIN) {
            query.where('a.userId = :userId', { userId: user.id });
        }
        if (status)
            query.andWhere('a.status = :status', { status });
        if (doctor)
            query.andWhere('a.doctor LIKE :doctor', { doctor: `%${doctor}%` });
        return query.orderBy('a.dateTime', 'ASC').getMany();
    }
    async findOne(id, user) {
        const a = await this.repo.findOne({ where: { id } });
        if (!a)
            throw new common_1.NotFoundException('Agendamento não encontrado');
        if (user.role !== user_entity_1.UserRole.ADMIN && a.userId !== user.id) {
            throw new common_1.ForbiddenException('Sem permissão para acessar este agendamento');
        }
        return a;
    }
    async create(dto, user) {
        const a = this.repo.create({ ...dto, userId: user.id });
        return this.repo.save(a);
    }
    async update(id, dto, user) {
        const a = await this.findOne(id, user);
        Object.assign(a, dto);
        return this.repo.save(a);
    }
    async remove(id, user) {
        const a = await this.findOne(id, user);
        return this.repo.remove(a);
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map