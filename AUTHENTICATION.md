# PramanSetu Authentication System

## 🎯 Overview

PramanSetu uses a role-based authentication system with **4 user types** aligned with your app flow:

1. **Learner** - Students/individuals collecting micro-credentials
2. **Employer** - Companies searching and verifying credentials
3. **Provider** - Educational institutions/platforms issuing credentials
4. **Admin** - NCVET regulators managing the platform

---

## 🔑 User Roles & Features

### 1. LEARNER
**Purpose:** Build unified digital skill portfolio

**Registration Fields:**
- firstName, lastName, email, password
- role: `"learner"`
- preferredLanguages (default: `['en']`)

**Profile Features:**
- DigiLocker/Aadhaar integration flags
- Preferred languages for accessibility
- Profile completion status

**Flow:**
- Register → Set up profile → Link external accounts → View consolidated credentials → Stackability analysis → Learning pathways

---

### 2. EMPLOYER
**Purpose:** Search profiles and verify credentials

**Registration Fields:**
- firstName, lastName, email, password
- role: `"employer"`
- **organization** (required)
- designation, companySize, industry

**Profile Features:**
- Company information
- Bulk verification access
- Analytics dashboard permissions

**Flow:**
- Register → Dashboard → Search/filter profiles by NSQF → Request verification → Receive secure reports → Scan QR codes

---

### 3. PROVIDER
**Purpose:** Issue and manage micro-credentials

**Registration Fields:**
- firstName, lastName, email, password
- role: `"provider"`
- **organization** (required)
- providerType (University/Training Institute/Online Platform/etc.)
- accreditationNumber

**Profile Features:**
- Accreditation status
- Provider type classification
- Enrollment notifications

**Flow:**
- Register → Accreditation verification → Issue credentials → Receive enrollment notifications → Respond to verification requests

---

### 4. ADMIN (NCVET)
**Purpose:** Regulate and manage platform

**Registration Fields:**
- firstName, lastName, email, password
- role: `"admin"`
- permissions array

**Admin Permissions:**
- `manage_users` - User management
- `verify_providers` - Accredit providers
- `manage_credentials` - Credential oversight
- `view_analytics` - Platform analytics
- `manage_settings` - System configuration
- `audit_logs` - Compliance auditing

**Flow:**
- Dashboard → Analytics & reporting → Accredit providers → Quality assurance audits → Policy enforcement

---

## 📋 API Endpoints

### Sign Up - `POST /api/auth/signup`

**Request Body Examples:**

**Learner:**
```json
{
  "firstName": "Raj",
  "lastName": "Kumar",
  "email": "raj@example.com",
  "password": "password123",
  "role": "learner",
  "phone": "+91-9876543210"
}
```

**Employer:**
```json
{
  "firstName": "Priya",
  "lastName": "Sharma",
  "email": "priya@techcorp.com",
  "password": "password123",
  "role": "employer",
  "organization": "TechCorp India",
  "designation": "HR Manager",
  "companySize": "201-500",
  "industry": "Information Technology",
  "phone": "+91-9876543210"
}
```

**Provider:**
```json
{
  "firstName": "Dr. Amit",
  "lastName": "Patel",
  "email": "admin@iitbombay.ac.in",
  "password": "password123",
  "role": "provider",
  "organization": "IIT Bombay",
  "providerType": "University",
  "phone": "+91-9876543210"
}
```

**Admin:**
```json
{
  "firstName": "Sunita",
  "lastName": "Reddy",
  "email": "sunita@ncvet.gov.in",
  "password": "password123",
  "role": "admin",
  "phone": "+91-9876543210"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj@example.com",
    "role": "learner",
    "organization": null,
    "profileComplete": false
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Sign In - `POST /api/auth/signin`

**Request:**
```json
{
  "email": "raj@example.com",
  "password": "password123"
}
```

**Response (200) - Learner:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj@example.com",
    "role": "learner",
    "profileComplete": false,
    "isVerified": false,
    "digiLockerLinked": false,
    "aadhaarVerified": false,
    "preferredLanguages": ["en"]
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response varies by role** - includes role-specific fields

---

### Get Current User - `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "user": {
    "id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj@example.com",
    "role": "learner",
    "phone": "+91-9876543210",
    "profileComplete": false,
    "isVerified": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    // Role-specific fields...
    "digiLockerLinked": false,
    "aadhaarVerified": false,
    "preferredLanguages": ["en"]
  }
}
```

---

### Forgot Password - `POST /api/auth/forgot-password`

**Request:**
```json
{
  "email": "raj@example.com"
}
```

**Response (200):**
```json
{
  "message": "If the email exists, a reset link has been sent"
}
```

---

### Reset Password - `POST /api/auth/reset-password`

**Request:**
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

## 🗄️ Database Schema

### User Model
```typescript
{
  firstName: string (required)
  lastName: string (required)
  email: string (required, unique)
  password: string (required, hashed)
  role: 'learner' | 'employer' | 'provider' | 'admin' (required)
  phone?: string
  
  // Employer/Provider
  organization?: string
  designation?: string
  
  // Learner specific
  digiLockerLinked?: boolean
  aadhaarVerified?: boolean
  preferredLanguages?: string[]
  
  // Provider specific
  providerType?: string
  accreditationNumber?: string
  isAccredited?: boolean
  
  // Employer specific
  companySize?: string
  industry?: string
  
  // Admin specific
  permissions?: string[]
  
  // Common
  profileComplete: boolean
  isVerified: boolean
  isActive: boolean
  resetToken?: string
  resetTokenExpiry?: Date
  createdAt: Date
  updatedAt: Date
}
```

---

## 🔒 Security Features

✅ **Password Hashing** - bcrypt with 12 rounds
✅ **JWT Tokens** - 7-day expiry with role information
✅ **Email Validation** - Regex pattern matching
✅ **Role Validation** - Enum-based type checking
✅ **Account Status** - Active/inactive flags
✅ **Secure Password Reset** - Time-limited tokens
✅ **MongoDB Connection** - Cached connection pooling

---

## 🚀 Testing the Authentication

### 1. Start the dev server:
```bash
pnpm dev
```

### 2. Test with Postman/cURL:

**Sign Up Learner:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj@example.com",
    "password": "password123",
    "role": "learner"
  }'
```

**Sign In:**
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "raj@example.com",
    "password": "password123"
  }'
```

**Get Current User:**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📝 Next Steps

### Immediate:
- [ ] Update frontend forms to include role selection
- [ ] Add role-specific registration fields
- [ ] Implement role-based routing after login
- [ ] Create role-specific dashboards

### Phase 2:
- [ ] DigiLocker integration for Learners
- [ ] Aadhaar verification API
- [ ] Provider accreditation workflow
- [ ] Admin dashboard with analytics
- [ ] Email service for password reset

### Phase 3:
- [ ] OAuth providers (Google, Microsoft)
- [ ] Multi-language support
- [ ] Profile completion wizard
- [ ] Consent management system

---

## 🎨 Frontend Integration

Update your signup form to include role selection:

```tsx
<select name="role">
  <option value="learner">I'm a Learner</option>
  <option value="employer">I'm an Employer</option>
  <option value="provider">I'm a Provider</option>
</select>

{role === 'employer' && (
  <input name="organization" placeholder="Company Name" required />
)}

{role === 'provider' && (
  <input name="organization" placeholder="Institution Name" required />
)}
```

---

## 💾 Environment Variables

Ensure `.env.local` contains:
```env
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/pramansetu?retryWrites=true&w=majority&appName=Cluster0"
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"
APP_URL="http://localhost:3000"
```

---

✅ **Authentication system is ready!** All 4 roles are implemented with MongoDB integration.
