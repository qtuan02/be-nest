# Quick Reference

## 🚀 Chạy Project

```bash
# 1. Khởi động services
docker-compose up -d

# 2. Setup database
pnpm prisma:generate && pnpm prisma db push

# 3. Chạy app
pnpm start:dev
```

## 📍 URLs Quan Trọng

- **API**: http://localhost:3000/api
- **Swagger**: http://localhost:3000/api/docs
- **Health**: http://localhost:3000/api/health
- **RabbitMQ UI**: http://localhost:15672 (admin/admin)

## 🔑 Authentication

### Đăng ký

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "User Name",
    "password": "Password123!"
  }'
```

### Đăng nhập

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

### Sử dụng Token

```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 📝 Code Examples

### Tạo Protected Route

```typescript
@Controller('example')
@UseGuards(JwtAuthGuard)
export class ExampleController {
  @Get()
  findAll(@CurrentUser() user: any) {
    return { user };
  }
}
```

### Public Route

```typescript
@Controller('public')
export class PublicController {
  @Get()
  @Public()
  publicEndpoint() {
    return { message: 'Public' };
  }
}
```

### Role-based Route

```typescript
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  @Get()
  @Roles(ROLES.ADMIN)
  adminOnly() {
    return { message: 'Admin only' };
  }
}
```

### Sử dụng Repository

```typescript
@Injectable()
export class MyService {
  constructor(private repository: MyRepository) {}

  async findAll() {
    return this.repository.findAll();
  }
}
```

### Sử dụng Cache

```typescript
@Injectable()
export class MyService {
  constructor(private cache: RedisService) {}

  async getData(key: string) {
    const cached = await this.cache.get(key);
    if (cached) return cached;

    const data = await this.fetchData();
    await this.cache.set(key, data, 3600);
    return data;
  }
}
```

### Gửi Message qua RabbitMQ

```typescript
@Injectable()
export class MyService {
  constructor(private rabbitmq: RabbitMQService) {}

  async sendEvent() {
    await this.rabbitmq.emit(EVENT_PATTERNS.ORDER_CREATED, {
      orderId: '123',
      userId: '456',
    });
  }
}
```

## 🛠️ Commands Thường Dùng

```bash
# Development
pnpm start:dev              # Chạy với hot reload
pnpm start:debug            # Debug mode

# Code Quality
pnpm lint                   # Check linting
pnpm format                 # Format code
pnpm lint --fix             # Auto fix lint errors

# Database
pnpm prisma:generate        # Generate Prisma Client
pnpm prisma db push         # Push schema changes
pnpm prisma:seed            # Seed data

# Testing
pnpm test                   # Run tests
pnpm test:watch             # Watch mode
pnpm test:cov               # Coverage report

# Docker
docker-compose up -d        # Start services
docker-compose down         # Stop services
docker-compose ps           # Check status
docker-compose logs -f     # View logs
```

## 📦 Environment Variables

Các biến quan trọng trong `.env`:

```env
# App
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=mongodb://localhost:27017/nestjs

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# RabbitMQ
RABBITMQ_URL=amqp://localhost:5672

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d
```

## 🔍 Debugging

### Xem logs

```bash
# Application logs
tail -f /tmp/nestjs-run.log

# Docker logs
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f rabbitmq
```

### Test Database Connection

```bash
docker exec nestjs-mongodb mongosh nestjs --eval "db.users.find().limit(1)"
```

### Test Redis

```bash
docker exec nestjs-redis redis-cli ping
```

## 📚 Tài Liệu Tham Khảo

- [NestJS Docs](https://docs.nestjs.com/)
- [Prisma Docs](https://www.prisma.io/docs)
- [Swagger/OpenAPI](https://swagger.io/docs/)
