"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const bcrypt = require("bcrypt");
const AppDataSource = new typeorm_1.DataSource({
    type: 'better-sqlite3',
    database: 'clinica.db',
    entities: [__dirname + '/../**/*.entity.ts'],
    synchronize: true,
});
async function seed() {
    await AppDataSource.initialize();
    const userRepo = AppDataSource.getRepository('users');
    const appointmentRepo = AppDataSource.getRepository('appointments');
    console.log('Limpando dados existentes...');
    await appointmentRepo.query('DELETE FROM appointments');
    await userRepo.query('DELETE FROM users');
    console.log('Criando usuários...');
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const userHash = await bcrypt.hash('User@123', 10);
    const admin = await userRepo.save({
        name: 'Administrador',
        email: 'admin@clinica.com',
        phone: '(43) 99999-0000',
        password: adminHash,
        role: 'admin',
        status: 'approved',
    });
    const ana = await userRepo.save({
        name: 'Ana Souza',
        email: 'ana@clinica.com',
        phone: '(43) 99999-0001',
        password: userHash,
        role: 'user',
        status: 'approved',
    });
    console.log('\n✅ Seed concluído com sucesso!');
    console.log('----------------------------------------');
    console.log('Admin:       admin@clinica.com  / Admin@123');
    console.log('Funcionário: ana@clinica.com    / User@123');
    console.log('----------------------------------------');
    await AppDataSource.destroy();
}
seed().catch((err) => { console.error('Erro no seed:', err); process.exit(1); });
//# sourceMappingURL=seed.js.map