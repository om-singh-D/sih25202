import { NextRequest, NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import dbConnect from '@/lib/db';
import User, { UserRole } from '@/models/User';
import { createToken } from '@/lib/jwt';

interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  // Role-specific fields
  organization?: string;
  designation?: string;
  phone?: string;
  providerType?: string;
  companySize?: string;
  industry?: string;
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const body: SignupRequest = await request.json();
    const { 
      firstName, 
      lastName, 
      email, 
      password, 
      role,
      organization,
      designation,
      phone,
      providerType,
      companySize,
      industry
    } = body;

    // Validation
    if (!firstName || !lastName || !email || !password || !role) {
      return NextResponse.json(
        { error: 'First name, last name, email, password, and role are required' },
        { status: 400 }
      );
    }

    // Role validation
    const validRoles: UserRole[] = ['learner', 'employer', 'provider', 'admin'];
    if (!validRoles.includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role. Must be: learner, employer, provider, or admin' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Password validation (minimum 8 characters)
    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    // Role-specific validation
    if (role === 'employer' && !organization) {
      return NextResponse.json(
        { error: 'Organization name is required for employers' },
        { status: 400 }
      );
    }

    if (role === 'provider' && !organization) {
      return NextResponse.json(
        { error: 'Organization name is required for providers' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Create user with role-specific fields
    const userData: any = {
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      phone,
    };

    // Add role-specific fields
    if (role === 'employer') {
      userData.organization = organization;
      userData.designation = designation;
      userData.companySize = companySize;
      userData.industry = industry;
    } else if (role === 'provider') {
      userData.organization = organization;
      userData.providerType = providerType;
    } else if (role === 'learner') {
      userData.preferredLanguages = ['en']; // Default to English
    } else if (role === 'admin') {
      // Admins get default permissions
      userData.permissions = ['view_analytics', 'audit_logs'];
      userData.isVerified = true;
    }

    const user = await User.create(userData);

    // Create JWT token
    const token = createToken(
      { 
        userId: user._id.toString(), 
        email: user.email,
        role: user.role 
      },
      process.env.JWT_EXPIRES_IN || '7d'
    );

    return NextResponse.json(
      {
        message: 'User created successfully',
        user: {
          id: user._id.toString(),
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          organization: user.organization,
          profileComplete: user.profileComplete,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Signup error:', error);
    
    // Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        { error: messages.join(', ') },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
