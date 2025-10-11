import mongoose, { Schema, Document, Model } from 'mongoose';

export type UserRole = 'learner' | 'employer' | 'provider' | 'admin';

export interface IUser extends Document {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  
  // Profile fields
  phone?: string;
  organization?: string; // For employer/provider
  designation?: string; // For employer
  
  // Learner specific
  digiLockerLinked?: boolean;
  aadhaarVerified?: boolean;
  preferredLanguages?: string[];
  
  // Provider specific
  providerType?: string; // e.g., "University", "Training Institute", "Online Platform"
  accreditationNumber?: string;
  isAccredited?: boolean;
  
  // Employer specific
  companySize?: string;
  industry?: string;
  
  // Admin specific
  permissions?: string[];
  
  // Common
  profileComplete: boolean;
  isVerified: boolean;
  isActive: boolean;
  
  // Password reset
  resetToken?: string;
  resetTokenExpiry?: Date;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
    },
    role: {
      type: String,
      enum: ['learner', 'employer', 'provider', 'admin'],
      required: [true, 'Role is required'],
      default: 'learner',
    },
    
    // Profile fields
    phone: {
      type: String,
      trim: true,
    },
    organization: {
      type: String,
      trim: true,
    },
    designation: {
      type: String,
      trim: true,
    },
    
    // Learner specific
    digiLockerLinked: {
      type: Boolean,
      default: false,
    },
    aadhaarVerified: {
      type: Boolean,
      default: false,
    },
    preferredLanguages: [
      {
        type: String,
        enum: ['en', 'hi', 'bn', 'te', 'mr', 'ta', 'gu', 'kn', 'ml'],
      },
    ],
    
    // Provider specific
    providerType: {
      type: String,
      enum: ['University', 'Training Institute', 'Online Platform', 'Certification Body', 'Other'],
    },
    accreditationNumber: {
      type: String,
      trim: true,
    },
    isAccredited: {
      type: Boolean,
      default: false,
    },
    
    // Employer specific
    companySize: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
    },
    industry: {
      type: String,
      trim: true,
    },
    
    // Admin specific
    permissions: [
      {
        type: String,
        enum: [
          'manage_users',
          'verify_providers',
          'manage_credentials',
          'view_analytics',
          'manage_settings',
          'audit_logs',
        ],
      },
    ],
    
    // Common
    profileComplete: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    
    // Password reset
    resetToken: {
      type: String,
      select: false,
    },
    resetTokenExpiry: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ isActive: 1 });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
