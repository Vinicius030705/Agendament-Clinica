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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../users/user.entity");
let AuthService = class AuthService {
    constructor(usersRepository, jwtService) {
        this.usersRepository = usersRepository;
        this.jwtService = jwtService;
    }
    async register(dto) {
        if (dto.password !== dto.confirmPassword) {
            throw new common_1.BadRequestException('As senhas não coincidem');
        }
        const exists = await this.usersRepository.findOne({ where: { email: dto.email } });
        if (exists)
            throw new common_1.ConflictException('Email já cadastrado');
        const hash = await bcrypt.hash(dto.password, 10);
        const user = this.usersRepository.create({
            name: dto.name,
            email: dto.email,
            phone: dto.phone,
            password: hash,
        });
        await this.usersRepository.save(user);
        return { message: 'Cadastro realizado com sucesso. Aguarde aprovação do administrador.' };
    }
    async login(dto) {
        const user = await this.usersRepository.findOne({
            where: { email: dto.email },
            select: ['id', 'name', 'email', 'phone', 'role', 'status', 'password'],
        });
        if (!user)
            throw new common_1.UnauthorizedException('Email ou senha inválidos');
        const valid = await bcrypt.compare(dto.password, user.password);
        if (!valid)
            throw new common_1.UnauthorizedException('Email ou senha inválidos');
        if (user.status !== user_entity_1.UserStatus.APPROVED) {
            throw new common_1.UnauthorizedException('Cadastro ainda não aprovado pelo administrador.');
        }
        const payload = { sub: user.id, email: user.email, role: user.role };
        const token = this.jwtService.sign(payload);
        return {
            access_token: token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map