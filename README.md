# NestJS Backend Structure

Cấu trúc dự án NestJS tối ưu, tuân thủ best practices, dễ bảo trì và mở rộng.

> 📚 **Xem tài liệu chi tiết**: [docs/README.md](./docs/README.md)

## 📁 Project Structure

```
project-root/
├── docker-compose.yml          # Cấu hình MongoDB, Redis, RabbitMQ
├── .env.example                # Template cho environment variables
├── .env                        # Environment variables (gitignored)
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── nest-cli.json
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tsconfig.build.json
└── README.md
│
├── prisma/                     # Prisma ORM
│   ├── schema.prisma           # Database schema definition
│   ├── migrations/             # Migration files (auto-generated)
│   └── seeds/                  # Seed data scripts
│       └── seed.ts
│
├── src/
│   ├── main.ts                 # Application bootstrap (HTTP + Microservice)
│   ├── app.module.ts           # Root module
│   │
│   ├── shared/                 # Shared utilities & common code
│   │   ├── configs/            # Configuration modules với validation
│   │   │   ├── app.config.ts
│   │   │   ├── database.config.ts
│   │   │   ├── redis.config.ts
│   │   │   ├── rabbitmq.config.ts
│   │   │   └── jwt.config.ts
│   │   │
│   │   ├── constants/         # Application constants
│   │   │   ├── injection-tokens.ts
│   │   │   ├── queue-names.ts
│   │   │   ├── event-patterns.ts
│   │   │   ├── error-codes.ts
│   │   │   └── roles.ts
│   │   │
│   │   ├── decorators/         # Custom decorators
│   │   │   ├── current-user.decorator.ts
│   │   │   ├── public.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   │
│   │   ├── dtos/               # Base DTOs
│   │   │   ├── pagination.dto.ts
│   │   │   ├── base-response.dto.ts
│   │   │   └── base-query.dto.ts
│   │   │
│   │   ├── exceptions/         # Custom exceptions
│   │   │   ├── business.exception.ts
│   │   │   ├── validation.exception.ts
│   │   │   └── not-found.exception.ts
│   │   │
│   │   ├── filters/            # Exception filters
│   │   │   ├── http-exception.filter.ts
│   │   │   └── all-exceptions.filter.ts
│   │   │
│   │   ├── guards/             # Auth & authorization guards
│   │   │   ├── jwt-auth.guard.ts
│   │   │   ├── roles.guard.ts
│   │   │   └── refresh-token.guard.ts
│   │   │
│   │   ├── interceptors/       # Interceptors
│   │   │   ├── logging.interceptor.ts
│   │   │   ├── transform.interceptor.ts
│   │   │   └── timeout.interceptor.ts
│   │   │
│   │   ├── interfaces/         # Common interfaces
│   │   │   ├── repository.interface.ts
│   │   │   ├── logger.interface.ts
│   │   │   └── paginated-result.interface.ts
│   │   │
│   │   ├── logger/             # Logging system
│   │   │   ├── logger.module.ts
│   │   │   └── logger.service.ts
│   │   │
│   │   ├── middleware/        # Custom middleware
│   │   │   ├── logger.middleware.ts
│   │   │   └── request-id.middleware.ts
│   │   │
│   │   ├── pipes/              # Custom pipes
│   │   │   ├── validation.pipe.ts
│   │   │   └── parse-int.pipe.ts
│   │   │
│   │   ├── utils/              # Utility functions
│   │   │   ├── hash.util.ts
│   │   │   ├── date.util.ts
│   │   │   └── string.util.ts
│   │   │
│   │   └── validators/         # Custom validators
│   │       └── is-strong-password.validator.ts
│   │
│   ├── core/                   # Core infrastructure modules
│   │   ├── core.module.ts      # Aggregates all core modules
│   │   │
│   │   ├── database/           # Database layer
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   │
│   │   ├── cache/              # Caching layer
│   │   │   ├── redis-cache.module.ts
│   │   │   └── redis.service.ts
│   │   │
│   │   ├── messaging/          # Message queue
│   │   │   ├── rabbitmq.module.ts
│   │   │   ├── rabbitmq.service.ts
│   │   │   └── rabbitmq.options.ts
│   │   │
│   │   └── health/             # Health checks
│   │       ├── health.module.ts
│   │       ├── health.controller.ts
│   │       └── health.service.ts
│   │
│   └── modules/                # Feature modules
│       ├── auth/                # Authentication module
│       │   ├── dto/
│       │   │   ├── login.dto.ts
│       │   │   ├── register.dto.ts
│       │   │   └── refresh-token.dto.ts
│       │   ├── strategies/
│       │   │   ├── jwt.strategy.ts
│       │   │   └── refresh-token.strategy.ts
│       │   ├── auth.controller.ts
│       │   ├── auth.service.ts
│       │   ├── auth.module.ts
│       │   └── __tests__/
│       │
│       ├── users/               # User management
│       │   ├── dto/
│       │   │   ├── create-user.dto.ts
│       │   │   ├── update-user.dto.ts
│       │   │   └── user-query.dto.ts
│       │   ├── entities/
│       │   │   └── user.entity.ts
│       │   ├── interfaces/
│       │   │   └── user-repository.interface.ts
│       │   ├── users.controller.ts
│       │   ├── users.service.ts
│       │   ├── users.repository.ts
│       │   ├── users.module.ts
│       │   └── __tests__/
│       │
│       ├── orders/              # Order management
│       │   ├── dto/
│       │   ├── entities/
│       │   ├── interfaces/
│       │   ├── orders.controller.ts
│       │   ├── orders.service.ts
│       │   ├── orders.repository.ts
│       │   ├── orders.module.ts
│       │   └── __tests__/
│       │
│       └── notifications/       # Notification service (RabbitMQ consumer)
│           ├── dto/
│           ├── handlers/        # Message handlers
│           │   ├── order-created.handler.ts
│           │   └── user-registered.handler.ts
│           ├── notifications.controller.ts
│           ├── notifications.service.ts
│           ├── notifications.module.ts
│           └── __tests__/
│
└── test/                        # E2E Tests
    ├── app.e2e-spec.ts
    ├── jest-e2e.json
    └── fixtures/                # Test data & fixtures
        ├── users.fixture.ts
        └── orders.fixture.ts
```

## 📚 Structure Explanation

### 1. Shared Folder (`src/shared/`)

Chứa code dùng chung cho toàn bộ ứng dụng:

- **configs/**: Configuration modules với validation schema sử dụng `@nestjs/config`
- **constants/**: Hằng số để tránh magic strings, dễ maintain
- **decorators/**: Custom decorators để inject metadata (`@CurrentUser`, `@Public`, `@Roles`)
- **dtos/**: Base DTOs để reuse (PaginationDto, BaseResponseDto)
- **exceptions/**: Custom exception classes cho error handling nhất quán
- **filters/**: Global exception filters để handle errors
- **guards/**: Authentication & authorization guards (JWT, Roles)
- **interceptors/**: Cross-cutting concerns (logging, transform response, timeout)
- **interfaces/**: Common TypeScript interfaces
- **logger/**: Centralized logging system
- **middleware/**: Request/response middleware (logger, request ID)
- **pipes/**: Data transformation & validation pipes
- **utils/**: Pure utility functions (hash, date, string)
- **validators/**: Custom class-validator rules

### 2. Core Folder (`src/core/`)

Chứa infrastructure modules:

- **database/**: Prisma connection và service wrapper
- **cache/**: Redis caching layer với cache-manager
- **messaging/**: RabbitMQ microservice communication
- **health/**: Health check endpoints cho monitoring

### 3. Modules Folder (`src/modules/`)

Feature modules theo domain-driven design:

- Mỗi module độc lập, có thể test riêng
- Structure nhất quán: `dto/`, `entities/`, `interfaces/`, `controller`, `service`, `repository`, `module`
- **auth/**: Authentication với JWT và refresh token strategy
- **users/**: User management với repository pattern
- **orders/**: Order management
- **notifications/**: Message consumers với handlers/ cho từng event type

### 4. Testing Structure (`test/`)

- Unit tests trong `__tests__/` của mỗi module
- E2E tests trong `test/`
- Fixtures cho test data

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 8
- MongoDB
- Redis
- RabbitMQ

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Seed database
pnpm prisma:seed
```

### Running the app

```bash
# Development
pnpm start:dev

# Production
pnpm build
pnpm start:prod
```

### API Documentation

Swagger documentation available at: `http://localhost:3000/api/docs`

## 🛠️ Available Scripts

- `pnpm start:dev` - Start development server with watch mode
- `pnpm build` - Build for production
- `pnpm start:prod` - Start production server
- `pnpm test` - Run unit tests
- `pnpm test:e2e` - Run E2E tests
- `pnpm lint` - Lint code
- `pnpm format` - Format code with Prettier
- `pnpm prisma:generate` - Generate Prisma client
- `pnpm prisma:migrate` - Run database migrations
- `pnpm prisma:seed` - Seed database

## 📋 Best Practices Applied

1. **Separation of Concerns**: Tách biệt rõ ràng shared, core, modules
2. **Repository Pattern**: Abstraction cho data access layer
3. **Dependency Injection**: Sử dụng NestJS DI container
4. **Configuration Management**: Centralized config với validation
5. **Error Handling**: Custom exceptions và global filters
6. **Logging**: Centralized logging system
7. **Testing**: Structure rõ ràng cho unit và E2E tests
8. **Documentation**: Swagger/OpenAPI integration
9. **Type Safety**: TypeScript interfaces và DTOs với validation
10. **Code Reusability**: Base classes và utilities

## 🔐 Authentication

API sử dụng JWT authentication với refresh token:

- Register: `POST /api/auth/register`
- Login: `POST /api/auth/login`
- Refresh Token: `POST /api/auth/refresh`

Protected routes cần Bearer token trong header: `Authorization: Bearer <token>`

## 📝 Environment Variables

Xem `.env.example` để biết các biến môi trường cần thiết.

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Run tests
4. Submit pull request

## 📄 License

UNLICENSED
