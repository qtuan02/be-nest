# Tài Liệu Dự Án

Chào mừng đến với tài liệu dự án NestJS Backend!

## 📚 Mục Lục

1. [Hướng Dẫn Bắt Đầu](./GETTING_STARTED.md) - Setup và chạy project
2. [Tính Năng](./FEATURES.md) - Danh sách các tính năng đã implement
3. [API Documentation](./API.md) - Chi tiết các endpoints
4. [Kiến Trúc](./ARCHITECTURE.md) - Kiến trúc và design patterns

## 🚀 Quick Start

```bash
# 1. Cài đặt dependencies
pnpm install

# 2. Copy .env
cp .env.example .env

# 3. Khởi động Docker services
docker-compose up -d

# 4. Setup database
pnpm prisma:generate
pnpm prisma db push

# 5. Chạy ứng dụng
pnpm start:dev
```

Truy cập:

- API: http://localhost:3000/api
- Swagger: http://localhost:3000/api/docs
- Health: http://localhost:3000/api/health

## 📖 Tài Liệu Chi Tiết

Xem các file trong thư mục `docs/` để biết thêm chi tiết:

- **GETTING_STARTED.md**: Hướng dẫn setup và chạy project
- **FEATURES.md**: Danh sách đầy đủ các tính năng
- **API.md**: API endpoints và examples
- **ARCHITECTURE.md**: Kiến trúc hệ thống và design patterns

## 🛠️ Tech Stack

- **Framework**: NestJS 11
- **Database**: MongoDB với Prisma ORM
- **Cache**: Redis
- **Message Queue**: RabbitMQ
- **Authentication**: JWT với Passport
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest

## 📝 Notes

- Tất cả endpoints (trừ auth và health) yêu cầu JWT authentication
- Sử dụng Swagger UI để test API dễ dàng
- Code được format tự động khi save (Ctrl+S)
- Lint và format scripts có sẵn trong package.json
