# 🚀 Infrastructure Management Guide

This guide describes how to **add**, **remove**, or **modify** infrastructure modules within this production-ready architecture. The project follows a strict separation between **Domain Modules** (`src/modules/*`) and **Infrastructure Components** (`src/infrastructure/*`).

---

## 🏗️ Architecture Overview

- **Infrastructure Layer (`src/infrastructure/`)**: Contains services that connect to external systems (Database, Redis, Email, Storage, Stripe). These should be **agnostic** of your business logic.
- **Domain Modules (`src/modules/`)**: Contains your business logic (Users, Payments, Webhooks). These modules **import** infrastructure modules as needed.
- **Config Management**: All environment variables are validated via Zod in `src/config/env.schema.ts`.

---

## 🔧 Managing Infrastructure Modules

### 1. How to Add a New Infrastructure Module
Let's say you want to add a `SearchModule` (e.g., Elasticsearch or Algolia).

1.  **Create the Directory**:
    ```bash
    mkdir -p src/infrastructure/search
    ```
2.  **Define the Service**:
    Create `src/infrastructure/search/search.service.ts`.
    ```typescript
    @Injectable()
    export class SearchService {
      constructor(private readonly config: AppConfigService) {}
      async index(data: any) { /* implementation */ }
    }
    ```
3.  **Define the Module**:
    Create `src/infrastructure/search/search.module.ts`.
    ```typescript
    @Module({
      providers: [SearchService],
      exports: [SearchService],
    })
    export class SearchModule {}
    ```
4.  **Register in Config (Optional)**:
    - Update `src/config/env.schema.ts` to add any required API keys.
    - Update `src/config/configuration.ts` to map the env var to a config object.
    - Update `src/config/config.service.ts` to add a getter for the new property.
5.  **Global or Selective Import**:
    - Add `SearchModule` to `AppModule` imports if it should be available everywhere, or import it only in the specific domain modules (e.g., `ProductsModule`) that need it.

---

### 2. How to Remove an Infrastructure Module
If you don't need a specific service (e.g., removing the `StorageModule` if you don't handle files).

1.  **Check Dependencies**:
    Grep for references to the service globally to see which domain modules are using it.
    ```bash
    grep -r "StorageService" src/
    ```
2.  **Remove References**:
    In any domain module (e.g., `UsersService`), remove the injection of `StorageService` and its usage.
3.  **Unregister from AppModule**:
    In `src/app.module.ts`, remove `StorageModule` from the `imports` array.
4.  **Clean up Config**:
    - Remove related variables from `.env`.
    - Remove the validation rules from `src/config/env.schema.ts`.
    - Remove getters from `AppConfigService`.
5.  **Delete the Code**:
    Delete the `src/infrastructure/storage` directory.

---

### 3. How to Replace an Implementation
This boilerplate encourages "Dependency Inversion" where possible.

- **Example**: Replacing `EmailSender` (Mock) with a real `SendGridSender`.
- **Steps**:
    1. Update the implementation in `src/infrastructure/email/email.sender.ts`.
    2. Since the rest of the app depends on `EmailService`, which uses `EmailSender`, you only need to change that one file. The interface remains the same, so no domain modules need to be updated.

---

## ⚡ Core Rules for Infrastructure

1.  **No Direct Cross-talk**: Infrastructure modules should rarely import other infrastructure modules (except for `QueueModule` or `EventsModule`).
2.  **Interface Over Implementation**: If you plan to switch providers often (e.g., AWS S3 vs Azure Blob), define an interface and use a provider factory in your module.
3.  **Validation is Mandatory**: Never use `process.env` directly. Always go through `AppConfigService` to ensure all external configurations are validated at startup.

---

## 🧪 Testing new Infrastructure

When adding a new module, always add a simple health check or a "Ping" method.
1.  Add a check to `src/modules/health/health.controller.ts` using the NestJS Terminus integration to ensure your new infrastructure is reachable at startup.
