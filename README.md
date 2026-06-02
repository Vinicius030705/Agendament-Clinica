# 🏥 Sistema de Agendamento de Consultas Médicas

Stack: NestJS + React + MySQL

---

## ✅ Pré-requisitos

- Node.js 18+
- Docker Desktop instalado e rodando
- Git (opcional)

---

## 🚀 Como rodar o projeto

### 1. Suba o banco de dados MySQL com Docker

Abra o terminal na pasta raiz do projeto (onde está o `docker-compose.yml`) e rode:

```bash
docker-compose up -d
```

Aguarde alguns segundos para o MySQL iniciar completamente.

---

### 2. Inicie o Backend

```bash
cd backend
npm install
npm run start:dev
```

Aguarde aparecer a mensagem:
`Servidor rodando em http://localhost:3000/api/v1`

As tabelas são criadas automaticamente na primeira execução.

---

### 3. Rode o Seed (popular o banco com dados iniciais)

Com o backend rodando, abra **outro terminal** na pasta `backend` e rode:

```bash
npm run seed
```

---

### 4. Inicie o Frontend

Abra **outro terminal** na pasta `frontend` e rode:

```bash
cd frontend
npm install
npm run dev
```

Acesse: **http://localhost:5173**

---

## 🔑 Credenciais de acesso

| Perfil              | Email                   | Senha      | Status   |
|---------------------|-------------------------|------------|----------|
| Administrador       | admin@clinica.com       | Admin@123  | Aprovado |
| Funcionário         | ana@clinica.com         | User@123   | Aprovado |
| Funcionário Pendente| carlos@clinica.com      | User@123   | Pendente |
| Funcionário Pendente| beatriz@clinica.com     | User@123   | Pendente |

---

## 📋 Funcionalidades

### Admin
- Aprovar ou rejeitar cadastros de funcionários
- Visualizar e gerenciar todos os agendamentos
- Criar novos agendamentos

### Funcionário (usuário)
- Criar, editar e cancelar seus próprios agendamentos
- Visualizar dashboard com resumo

---

## 🗂️ Estrutura do Projeto

```
clinica-agendamento/
├── docker-compose.yml
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── appointments/
│   │   └── database/seed.ts
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── store/
    │   ├── lib/
    │   └── types/
    ├── .env
    └── package.json
```

---

## 🛠️ Endpoints da API

| Método | Rota                        | Descrição              | Acesso     |
|--------|-----------------------------|------------------------|------------|
| POST   | /api/v1/auth/register       | Cadastro de usuário    | Público    |
| POST   | /api/v1/auth/login          | Login                  | Público    |
| GET    | /api/v1/users               | Listar usuários        | Admin      |
| PATCH  | /api/v1/users/:id/approve   | Aprovar usuário        | Admin      |
| PATCH  | /api/v1/users/:id/reject    | Rejeitar usuário       | Admin      |
| GET    | /api/v1/appointments        | Listar agendamentos    | Autenticado|
| POST   | /api/v1/appointments        | Criar agendamento      | Autenticado|
| PATCH  | /api/v1/appointments/:id    | Editar agendamento     | Autenticado|
| DELETE | /api/v1/appointments/:id    | Excluir agendamento    | Autenticado|
