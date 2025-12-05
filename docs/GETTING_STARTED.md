# Hướng Dẫn Bắt Đầu

## Yêu Cầu Hệ Thống

- Node.js >= 18
- pnpm >= 8
- Docker & Docker Compose
- MongoDB, Redis, RabbitMQ (hoặc dùng Docker Compose)

## Cài Đặt

### 1. Clone và cài đặt dependencies

```bash
# Cài đặt dependencies
pnpm install
```

### 2. Cấu hình môi trường

```bash
# Copy file .env.example thành .env
cp .env.example .env

# Chỉnh sửa các giá trị trong .env nếu cần
```

### 3. Khởi động Docker services

```bash
# Khởi động MongoDB, Redis, RabbitMQ
docker-compose up -d

# Kiểm tra services đang chạy
docker-compose ps
```

### 4. Setup Database

```bash
# Generate Prisma Client
pnpm prisma:generate

# Push schema lên database (MongoDB)
pnpm prisma db push

# (Tùy chọn) Seed dữ liệu mẫu
pnpm prisma:seed
```

### 5. Chạy ứng dụng

```bash
# Development mode (với hot reload)
pnpm start:dev

# Production mode
pnpm build
pnpm start:prod
```

## Kiểm Tra

Sau khi chạy, truy cập:

- **API Base URL**: http://localhost:3000/api
- **Swagger Documentation**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/api/health

## Scripts Hữu Ích

```bash
# Development
pnpm start:dev          # Chạy với watch mode
pnpm start:debug        # Chạy với debug mode

# Build
pnpm build              # Build production
pnpm start:prod         # Chạy production

# Testing
pnpm test               # Unit tests
pnpm test:watch         # Watch mode
pnpm test:e2e           # E2E tests

# Code Quality
pnpm lint               # Lint code
pnpm format             # Format code

# Database
pnpm prisma:generate    # Generate Prisma Client
pnpm prisma db push     # Push schema
pnpm prisma:seed        # Seed data
```
