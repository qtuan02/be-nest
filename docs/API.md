# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Authentication

Hầu hết các endpoints yêu cầu JWT authentication. Sử dụng Bearer token trong header:

```
Authorization: Bearer <access_token>
```

## Endpoints

### Health Check

#### GET /health

Kiểm tra trạng thái hệ thống

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {
    "status": "ok",
    "info": {
      "memory_heap": { "status": "up" },
      "memory_rss": { "status": "up" },
      "storage": { "status": "up" }
    }
  }
}
```

---

### Authentication

#### POST /auth/register

Đăng ký user mới

**Request Body:**

```json
{
  "email": "user@example.com",
  "name": "User Name",
  "password": "Password123!"
}
```

**Response:**

```json
{
  "statusCode": 201,
  "message": "Success",
  "data": {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "User Name"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

#### POST /auth/login

Đăng nhập

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "User Name"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

#### POST /auth/refresh

Refresh access token

**Request Body:**

```json
{
  "refreshToken": "refresh_token_string"
}
```

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {
    "accessToken": "new_jwt_token",
    "refreshToken": "new_refresh_token"
  }
}
```

---

### Users

Tất cả endpoints yêu cầu authentication.

#### GET /users

Lấy danh sách users (có pagination)

**Query Parameters:**

- `page` (optional): Số trang (default: 1)
- `limit` (optional): Số items mỗi trang (default: 10, max: 100)
- `search` (optional): Tìm kiếm theo tên
- `email` (optional): Filter theo email

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {
    "data": [
      {
        "id": "user_id",
        "email": "user@example.com",
        "name": "User Name",
        "createdAt": "2025-12-05T00:00:00.000Z",
        "updatedAt": "2025-12-05T00:00:00.000Z"
      }
    ],
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```

#### GET /users/:id

Lấy user theo ID

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "User Name",
    "createdAt": "2025-12-05T00:00:00.000Z",
    "updatedAt": "2025-12-05T00:00:00.000Z"
  }
}
```

#### POST /users

Tạo user mới

**Request Body:**

```json
{
  "email": "newuser@example.com",
  "name": "New User",
  "password": "Password123!"
}
```

#### PATCH /users/:id

Cập nhật user

**Request Body:**

```json
{
  "email": "updated@example.com",
  "name": "Updated Name"
}
```

#### DELETE /users/:id

Xóa user

**Response:**

```json
{
  "statusCode": 200,
  "message": "Success"
}
```

---

## Error Responses

### Validation Error (400)

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errorCode": "VALIDATION_ERROR",
  "errors": [...]
}
```

### Unauthorized (401)

```json
{
  "statusCode": 401,
  "message": "Invalid credentials",
  "errorCode": "UNAUTHORIZED"
}
```

### Not Found (404)

```json
{
  "statusCode": 404,
  "message": "User with id xxx not found",
  "errorCode": "NOT_FOUND"
}
```

### Internal Server Error (500)

```json
{
  "statusCode": 500,
  "timestamp": "2025-12-05T00:00:00.000Z",
  "path": "/api/endpoint",
  "message": "Internal server error",
  "errorCode": "INTERNAL_SERVER_ERROR"
}
```

---

## Swagger UI

Truy cập Swagger documentation tại:

```
http://localhost:3000/api/docs
```

Swagger UI cung cấp:

- Interactive API testing
- Request/Response examples
- Authentication testing
- Schema documentation
