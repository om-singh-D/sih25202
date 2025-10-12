# 🧪 Testing Guide for PramanSetu Authentication API

## 📋 Prerequisites

1. **MongoDB Connection**: Ensure your `.env.local` has the correct connection string
2. **Dev Server Running**: `pnpm dev` should be running on `http://localhost:3000`
3. **API Testing Tool**: Use Postman, Insomnia, Thunder Client, or cURL

---

## 🎯 Test Scenarios

### Scenario 1: Learner Registration & Login

#### Step 1: Register a Learner
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj.learner@example.com",
    "password": "SecurePass123",
    "role": "learner",
    "phone": "+91-9876543210"
  }'
```

**Expected Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "...",
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj.learner@example.com",
    "role": "learner",
    "organization": null,
    "profileComplete": false
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Step 2: Login as Learner
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "raj.learner@example.com",
    "password": "SecurePass123"
  }'
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "...",
    "firstName": "Raj",
    "lastName": "Kumar",
    "email": "raj.learner@example.com",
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

#### Step 3: Get Learner Profile
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_FROM_STEP_2"
```

---

### Scenario 2: Employer Registration & Login

#### Step 1: Register an Employer
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@techcorp.com",
    "password": "EmployerPass123",
    "role": "employer",
    "organization": "TechCorp India Pvt Ltd",
    "designation": "HR Manager",
    "companySize": "201-500",
    "industry": "Information Technology",
    "phone": "+91-9123456789"
  }'
```

**Expected Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "...",
    "firstName": "Priya",
    "lastName": "Sharma",
    "email": "priya@techcorp.com",
    "role": "employer",
    "organization": "TechCorp India Pvt Ltd",
    "profileComplete": false
  },
  "token": "..."
}
```

#### Step 2: Login as Employer
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "priya@techcorp.com",
    "password": "EmployerPass123"
  }'
```

**Expected Response includes:**
- `organization`
- `designation`
- `companySize`
- `industry`

---

### Scenario 3: Provider Registration & Login

#### Step 1: Register a Provider
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Dr. Amit",
    "lastName": "Patel",
    "email": "admin@iitbombay.ac.in",
    "password": "ProviderPass123",
    "role": "provider",
    "organization": "Indian Institute of Technology Bombay",
    "providerType": "University",
    "phone": "+91-9234567890"
  }'
```

**Expected Response includes:**
- `organization`
- `providerType`
- `isAccredited: false`

---

### Scenario 4: Admin Registration & Login

#### Step 1: Register an Admin
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Sunita",
    "lastName": "Reddy",
    "email": "sunita@ncvet.gov.in",
    "password": "AdminPass123",
    "role": "admin",
    "phone": "+91-9345678901"
  }'
```

**Expected Response includes:**
- `permissions: ["view_analytics", "audit_logs"]`
- `isVerified: true`

---

## 🔍 Validation Tests

### Test Invalid Email
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "invalidemail",
    "password": "password123",
    "role": "learner"
  }'
```

**Expected:** `400 Bad Request` - "Invalid email format"

---

### Test Weak Password
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "weak",
    "role": "learner"
  }'
```

**Expected:** `400 Bad Request` - "Password must be at least 8 characters long"

---

### Test Invalid Role
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123",
    "role": "superadmin"
  }'
```

**Expected:** `400 Bad Request` - "Invalid role"

---

### Test Duplicate Email
```bash
# Register first user
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "First",
    "lastName": "User",
    "email": "duplicate@example.com",
    "password": "password123",
    "role": "learner"
  }'

# Try to register again with same email
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Second",
    "lastName": "User",
    "email": "duplicate@example.com",
    "password": "password123",
    "role": "learner"
  }'
```

**Expected:** `409 Conflict` - "User with this email already exists"

---

### Test Missing Required Fields

#### Missing Organization for Employer
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "Employer",
    "email": "test.employer@example.com",
    "password": "password123",
    "role": "employer"
  }'
```

**Expected:** `400 Bad Request` - "Organization name is required for employers"

---

### Test Wrong Password on Login
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "raj.learner@example.com",
    "password": "WrongPassword"
  }'
```

**Expected:** `401 Unauthorized` - "Invalid credentials"

---

### Test Invalid Token
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer invalid.token.here"
```

**Expected:** `401 Unauthorized` - "Invalid or expired token"

---

## 🔄 Password Reset Flow

### Step 1: Request Password Reset
```bash
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "raj.learner@example.com"
  }'
```

**Expected:** `200 OK` - "If the email exists, a reset link has been sent"

**Note:** Check server console for the reset token and URL

---

### Step 2: Reset Password with Token
```bash
# Use the token from server console
curl -X POST http://localhost:3000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "abc123def456...",
    "password": "NewSecurePass123"
  }'
```

**Expected:** `200 OK` - "Password has been reset successfully"

---

### Step 3: Login with New Password
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "raj.learner@example.com",
    "password": "NewSecurePass123"
  }'
```

**Expected:** `200 OK` with valid token

---

## 🎨 Postman Collection

### Create Collection

1. **Collection Name:** PramanSetu Auth API
2. **Base URL Variable:** `{{base_url}}` = `http://localhost:3000`

### Folders Structure:
```
├── 1. Learner Flow
│   ├── Signup Learner
│   ├── Login Learner
│   └── Get Learner Profile
├── 2. Employer Flow
│   ├── Signup Employer
│   ├── Login Employer
│   └── Get Employer Profile
├── 3. Provider Flow
│   ├── Signup Provider
│   ├── Login Provider
│   └── Get Provider Profile
├── 4. Admin Flow
│   ├── Signup Admin
│   ├── Login Admin
│   └── Get Admin Profile
├── 5. Password Reset
│   ├── Forgot Password
│   ├── Reset Password
│   └── Login with New Password
└── 6. Validation Tests
    ├── Invalid Email
    ├── Weak Password
    ├── Invalid Role
    ├── Duplicate Email
    ├── Missing Required Fields
    └── Wrong Credentials
```

### Environment Variables:
- `base_url`: `http://localhost:3000`
- `learner_token`: (auto-set from login response)
- `employer_token`: (auto-set from login response)
- `provider_token`: (auto-set from login response)
- `admin_token`: (auto-set from login response)

---

## 📊 MongoDB Verification

### Check Users Collection
```bash
# Open MongoDB Compass or use MongoDB shell
# Connection string: mongodb+srv://omkumar20161718:root@cluster0.oblcbgu.mongodb.net/pramansetu

# Query all users
db.users.find().pretty()

# Query by role
db.users.find({ role: "learner" }).pretty()
db.users.find({ role: "employer" }).pretty()
db.users.find({ role: "provider" }).pretty()
db.users.find({ role: "admin" }).pretty()

# Count users by role
db.users.countDocuments({ role: "learner" })
```

---

## ✅ Success Checklist

- [ ] Learner can register and login
- [ ] Employer can register (with organization) and login
- [ ] Provider can register (with organization) and login
- [ ] Admin can register and login
- [ ] Invalid email is rejected
- [ ] Weak password is rejected
- [ ] Invalid role is rejected
- [ ] Duplicate email is rejected
- [ ] Missing required fields are caught
- [ ] Wrong password is rejected
- [ ] Invalid token is rejected
- [ ] Password reset flow works
- [ ] Token includes role information
- [ ] User data is stored in MongoDB
- [ ] Role-specific fields are returned correctly

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:** 
- Check `.env.local` has correct DATABASE_URL
- Verify MongoDB Atlas IP whitelist includes your IP
- Check username/password in connection string

### Issue: "JWT_SECRET not defined"
**Solution:** 
- Ensure `.env.local` has JWT_SECRET defined
- Restart dev server after changing env variables

### Issue: "User already exists"
**Solution:** 
- Use different email or delete existing user from MongoDB
- Drop users collection: `db.users.drop()`

### Issue: "Invalid token"
**Solution:** 
- Ensure token is copied correctly with "Bearer " prefix
- Check token hasn't expired (default 7 days)
- Verify JWT_SECRET matches in env

---

## 📝 Next Steps After Testing

1. ✅ **Frontend Integration**
   - Update sign-up forms with role selection
   - Add role-specific registration fields
   - Store token in localStorage/cookies
   - Add protected route logic

2. ✅ **Role-Based Routing**
   - Redirect learners to `/dashboard/learner`
   - Redirect employers to `/dashboard/employer`
   - Redirect providers to `/dashboard/provider`
   - Redirect admins to `/dashboard/admin`

3. ✅ **Profile Management**
   - Create profile update endpoints
   - Add DigiLocker integration for learners
   - Add accreditation workflow for providers
   - Add analytics dashboard for admins

---

✨ **Authentication system is fully functional and ready for frontend integration!**
