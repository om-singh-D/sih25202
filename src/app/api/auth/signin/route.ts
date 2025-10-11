import { NextRequest, NextResponse } from 'next/server';
import { compare } from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { createToken } from '@/lib/jwt';

interface SigninRequest {
  email: string;
  password: string;
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const body: SigninRequest = await request.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user in database
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if account is active
    if (!user.isActive) {
      return NextResponse.json(
        { error: 'Account has been deactivated. Please contact support.' },
        { status: 403 }
      );
    }

    // Verify password
    const isValidPassword = await compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create JWT token with role information
    const token = createToken(
      { 
        userId: user._id.toString(), 
        email: user.email,
        role: user.role 
      },
      process.env.JWT_EXPIRES_IN || '7d'
    );

    // Prepare user response based on role
    const userResponse: any = {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      profileComplete: user.profileComplete,
      isVerified: user.isVerified,
    };

    // Add role-specific fields
    if (user.role === 'learner') {
      userResponse.digiLockerLinked = user.digiLockerLinked;
      userResponse.aadhaarVerified = user.aadhaarVerified;
      userResponse.preferredLanguages = user.preferredLanguages;
    } else if (user.role === 'employer' || user.role === 'provider') {
      userResponse.organization = user.organization;
      userResponse.designation = user.designation;
    }

    if (user.role === 'provider') {
      userResponse.isAccredited = user.isAccredited;
      userResponse.providerType = user.providerType;
    }

    if (user.role === 'admin') {
      userResponse.permissions = user.permissions;
    }

    return NextResponse.json(
      {
        message: 'Login successful',
        user: userResponse,
        token,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Signin error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
