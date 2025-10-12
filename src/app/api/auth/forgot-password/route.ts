import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import dbConnect from '@/lib/db';
import User from '@/models/User';

interface ForgotPasswordRequest {
  email: string;
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const body: ForgotPasswordRequest = await request.json();
    const { email } = body;

    // Validation
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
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

    // Check if user exists in database
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      // Don't reveal if user exists or not for security
      return NextResponse.json(
        { message: 'If the email exists, a reset link has been sent' },
        { status: 200 }
      );
    }

    // Generate reset token
    const resetToken = randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    // Save reset token to database
    await User.findByIdAndUpdate(user._id, {
      resetToken,
      resetTokenExpiry,
    });

    // TODO: Send email with reset link
    // Example using nodemailer:
    const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;
    // await sendEmail({
    //   to: email,
    //   subject: 'PramanSetu - Password Reset Request',
    //   html: `
    //     <h2>Password Reset Request</h2>
    //     <p>Hi ${user.firstName},</p>
    //     <p>You requested a password reset for your PramanSetu account.</p>
    //     <p>Click this <a href="${resetUrl}">link</a> to reset your password.</p>
    //     <p>This link will expire in 1 hour.</p>
    //     <p>If you didn't request this, please ignore this email and your password will remain unchanged.</p>
    //   `,
    // });

    console.log('✉️ Reset token generated for:', email);
    console.log('🔗 Reset URL:', resetUrl);

    return NextResponse.json(
      {
        message: 'If the email exists, a reset link has been sent',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
