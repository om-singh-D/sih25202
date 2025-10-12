# PramanSetu Authentication API

This folder contains the authentication API routes for PramanSetu.

## Available Endpoints

### 1. Sign Up
**Endpoint:** `POST /api/auth/signup`

Creates a new user account with hashed password and returns a JWT token.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 2. Sign In
**Endpoint:** `POST /api/auth/signin`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": "1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 3. Get Current User
**Endpoint:** `GET /api/auth/me`

Returns the currently authenticated user's information based on JWT token.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "user": {
    "id": "1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Forgot Password
**Endpoint:** `POST /api/auth/forgot-password`

Sends a password reset email to the user.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (200):**
```json
{
  "message": "If the email exists, a reset link has been sent"
}
```

---

### 5. Reset Password
**Endpoint:** `POST /api/auth/reset-password`

Resets the user's password using a valid reset token.

**Request Body:**
```json
{
  "token": "abc123def456...",
  "password": "newpassword123"
}
```

**Response (200):**
```json
{
  "message": "Password has been reset successfully"
}
```

---

## Setup Instructions

### 1. Environment Variables

Copy `.env.example` to `.env.local` and update with your actual values:

```bash
cp .env.example .env.local
```

Required variables:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret key for JWT token generation (use a strong random string)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`: Email configuration for password reset

### 2. Database Integration

The current implementation uses **mock data**. To integrate with a real database:

#### Option A: Prisma (Recommended)

1. Install Prisma:
```bash
pnpm add @prisma/client
pnpm add -D prisma
```

2. Initialize Prisma:
```bash
pnpm prisma init
```

3. Define your schema in `prisma/schema.prisma`:
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  firstName String
  lastName  String
  password  String
  resetToken        String?
  resetTokenExpiry  DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

4. Generate Prisma Client:
```bash
pnpm prisma generate
pnpm prisma db push
```

5. Update the API routes to use Prisma:
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Example in signup route:
const user = await prisma.user.create({
  data: {
    firstName,
    lastName,
    email,
    password: hashedPassword,
  },
});
```

#### Option B: MongoDB with Mongoose

1. Install Mongoose:
```bash
pnpm add mongoose
```

2. Create models and connect to MongoDB
3. Replace the TODO comments in each route file

### 3. Email Configuration (for password reset)

#### Using Gmail:
1. Enable 2-factor authentication
2. Generate an App Password: Google Account → Security → 2-Step Verification → App passwords
3. Use the App Password in `SMTP_PASSWORD`

#### Using SendGrid/Mailgun:
Update SMTP configuration accordingly.

### 4. Security Recommendations

- **JWT_SECRET**: Use a strong random string (minimum 32 characters)
- **Password Hashing**: Using bcrypt with 12 rounds (already implemented)
- **Token Expiry**: Default is 7 days, adjust based on security needs
- **HTTPS**: Always use HTTPS in production
- **Rate Limiting**: Consider adding rate limiting to prevent brute force attacks
- **Input Validation**: Implemented basic validation, consider using Zod/Yup for complex validation

### 5. Testing the API

Use tools like Postman, Insomnia, or curl:

```bash
# Sign Up
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","password":"password123"}'

# Sign In
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Current User
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Next Steps

1. **Database Setup**: Replace mock data with actual database queries
2. **Email Service**: Implement email sending for password reset
3. **OAuth Integration**: Add Google/Microsoft OAuth providers
4. **Middleware**: Create protected route middleware
5. **Error Handling**: Add comprehensive error logging
6. **Rate Limiting**: Add rate limiting to prevent abuse
7. **Validation**: Use Zod for schema validation
8. **Testing**: Add unit and integration tests

---

## Error Codes

- `400`: Bad Request (validation error)
- `401`: Unauthorized (invalid credentials or token)
- `404`: Not Found
- `409`: Conflict (user already exists)
- `500`: Internal Server Error
