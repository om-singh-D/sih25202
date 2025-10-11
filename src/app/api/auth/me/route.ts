import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyToken } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const token = request.headers.get('authorization')?.split(' ')[1];

    if (!token) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = verifyToken(token);

    // Fetch user from database
    const user = await User.findById(decoded.userId).select('-password -resetToken -resetTokenExpiry');
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: 'Account has been deactivated' },
        { status: 403 }
      );
    }

    // Prepare user response based on role
    const userResponse: any = {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      phone: user.phone,
      profileComplete: user.profileComplete,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    // Add role-specific fields
    if (user.role === 'learner') {
      userResponse.digiLockerLinked = user.digiLockerLinked;
      userResponse.aadhaarVerified = user.aadhaarVerified;
      userResponse.preferredLanguages = user.preferredLanguages;
    } else if (user.role === 'employer') {
      userResponse.organization = user.organization;
      userResponse.designation = user.designation;
      userResponse.companySize = user.companySize;
      userResponse.industry = user.industry;
    } else if (user.role === 'provider') {
      userResponse.organization = user.organization;
      userResponse.providerType = user.providerType;
      userResponse.accreditationNumber = user.accreditationNumber;
      userResponse.isAccredited = user.isAccredited;
    } else if (user.role === 'admin') {
      userResponse.permissions = user.permissions;
    }

    return NextResponse.json(
      {
        user: userResponse,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Invalid or expired token' },
      { status: 401 }
    );
  }
}
