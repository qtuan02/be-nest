# Kiến Trúc Hệ Thống

## Tổng Quan

Ứng dụng NestJS được tổ chức theo kiến trúc **Layered Architecture** với **Domain-Driven Design** principles.

## Cấu Trúc Thư Mục

```
src/
├── shared/          # Shared utilities (cross-cutting concerns)
├── core/            # Infrastructure modules
└── modules/         # Business logic modules
```

## Layers

### 1. Shared Layer (`src/shared/`)

Chứa code dùng chung cho toàn bộ ứng dụng:

- **configs/**: Configuration với validation
- **constants/**: Application constants
- **decorators/**: Custom decorators
- **dtos/**: Base DTOs
- **exceptions/**: Custom exceptions
- **filters/**: Exception filters
- **guards/**: Authentication & authorization
- **interceptors/**: Cross-cutting concerns
- **interfaces/**: Common interfaces
- **logger/**: Logging system
- **middleware/**: Request/response middleware
- **pipes/**: Data transformation
- **utils/**: Utility functions
- **validators/**: Custom validators

### 2. Core Layer (`src/core/`)

Chứa infrastructure modules:

- **database/**: Prisma ORM integration
- **cache/**: Redis caching
- **messaging/**: RabbitMQ microservice
- **health/**: Health check endpoints

### 3. Modules Layer (`src/modules/`)

Chứa business logic modules:

Mỗi module có structure nhất quán:

```
module-name/
├── dto/              # Data Transfer Objects
├── entities/         # Domain entities
├── interfaces/       # Module interfaces
├── __tests__/        # Unit tests
├── module.controller.ts
├── module.service.ts
├── module.repository.ts
└── module.module.ts
```

## Design Patterns

### 1. Repository Pattern

- Tách biệt data access logic
- Dễ dàng test và mock
- Abstraction layer cho database

### 2. Dependency Injection

- NestJS built-in DI container
- Loose coupling
- Easy testing

### 3. Strategy Pattern

- JWT Strategy cho authentication
- Refresh Token Strategy

### 4. Decorator Pattern

- Custom decorators (`@CurrentUser`, `@Public`, `@Roles`)
- Metadata-driven programming

## Data Flow

```
Request
  ↓
Middleware (Request ID, Logger)
  ↓
Guards (Auth, Roles)
  ↓
Interceptors (Logging, Transform)
  ↓
Controller
  ↓
Service (Business Logic)
  ↓
Repository (Data Access)
  ↓
Database (Prisma/MongoDB)
```

## Security

### Authentication Flow

1. User đăng nhập → Nhận access token + refresh token
2. Access token dùng cho các protected routes
3. Khi access token hết hạn → Dùng refresh token để lấy token mới

### Authorization

- Role-based access control (RBAC)
- `@Roles()` decorator để kiểm soát quyền truy cập
- RolesGuard kiểm tra roles của user

## Error Handling

```
Exception
  ↓
Exception Filter (Global)
  ↓
Structured Error Response
  ↓
Client
```

## Caching Strategy

- Redis cache layer
- Configurable TTL
- Cache-aside pattern

## Message Queue

- RabbitMQ cho async communication
- Event-driven architecture
- Microservice support

## Best Practices

1. **Separation of Concerns**: Mỗi layer có trách nhiệm riêng
2. **Single Responsibility**: Mỗi class/module làm một việc
3. **DRY**: Reuse code qua shared utilities
4. **Type Safety**: TypeScript strict mode
5. **Error Handling**: Centralized exception handling
6. **Logging**: Structured logging
7. **Testing**: Unit tests và E2E tests
8. **Documentation**: Swagger/OpenAPI
