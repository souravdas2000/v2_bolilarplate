# NestJS — Production-Ready API Template

This repository provides a high-performance, strictly structured, and decoupled architecture for production-grade NestJS applications.

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   ```bash
   cp .env.example .env
   # Update variables in .env
   ```

3. **Initialize Database**:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

4. **Run Application**:
   ```bash
   npm run start:dev
   ```

## 🏗️ Architecture Key Principles

-   **Rule 1: Email via Queues**: `EmailService.enqueueEmail()` only adds jobs. `EmailProcessor` sends them. Ensures reliability.
-   **Rule 2: Domain vs Prisma**: Entities in `modules/*/entities` are pure domain models. Repositories handle the mapping.
-   **Rule 3: Decoupled Modules**: Modules communicate via Domain Events (`EventEmitter2`), preventing circular dependencies.
-   **Rule 4: Global Protection**: JWT Auth is enabled globally (`JwtAuthGuard`). Use `@SkipAuth()` only where needed.
-   **Rule 5: Strict Validation**: Every DTO is strictly validated with `class-validator` and `class-transformer`.

## 🛠️ Tech Stack

-   **Framework**: [NestJS](https://nestjs.com/) (Stable)
-   **ORM**: [Prisma](https://www.prisma.io/)
-   **Validation**: [Zod](https://zod.dev/) & [class-validator](https://github.com/typestack/class-validator)
-   **Database**: PostgreSQL
-   **Cache/Queue**: Redis & [BullMQ](https://docs.bullmq.io/)
-   **Logging**: [Pino](https://getpino.io/)
-   **Auth**: Passport JWT + Refresh Token Rotation
-   **Authz**: [CASL](https://casl.js.org/)

## 📖 Documentation

-   **Swagger**: `http://localhost:3000/docs`
-   **Architecture decisions**: Check `/docs/adr`
-   **API guide**: Check `/docs/api-conventions.md`
