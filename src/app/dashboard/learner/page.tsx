'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Award, 
  TrendingUp, 
  Link2, 
  FileCheck,
  GraduationCap
} from 'lucide-react';

export default function LearnerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!userData || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'learner') {
      router.push(`/dashboard/${parsedUser.role}`);
      return;
    }

    setUser(parsedUser);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              PramanSetu
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.firstName}!
              </span>
              <Button onClick={handleLogout} variant="outline" size="sm">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Learner Dashboard
          </h1>
          <p className="text-gray-600">
            Build and manage your unified digital credential portfolio
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-8 h-8 text-blue-600" />
              <h3 className="text-sm font-medium text-gray-600">Total Credentials</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-green-600 mt-1">+3 this month</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Link2 className="w-8 h-8 text-green-600" />
              <h3 className="text-sm font-medium text-gray-600">Connected Platforms</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">5</p>
            <p className="text-sm text-gray-500 mt-1">Udemy, Coursera, NPTEL</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <h3 className="text-sm font-medium text-gray-600">Learning Progress</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">68%</p>
            <p className="text-sm text-purple-600 mt-1">On track for Q4 goals</p>
          </div>
        </div>

        {/* Recent Credentials */}
        <div className="mb-8 bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Credentials</h3>
          <div className="space-y-4">
            {[
              { name: 'Full Stack Web Development', issuer: 'Udemy', date: 'Oct 5, 2025', level: 'NSQF Level 6' },
              { name: 'Data Science with Python', issuer: 'Coursera', date: 'Sep 28, 2025', level: 'NSQF Level 7' },
              { name: 'Digital Marketing Fundamentals', issuer: 'Google Digital Unlocked', date: 'Sep 15, 2025', level: 'NSQF Level 5' },
              { name: 'Cloud Computing Basics', issuer: 'NPTEL', date: 'Aug 30, 2025', level: 'NSQF Level 6' }
            ].map((cred, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium">{cred.name}</p>
                    <p className="text-sm text-gray-600">{cred.issuer} • {cred.date}</p>
                  </div>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{cred.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 rounded-lg p-3">
                <Link2 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Connect Accounts</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Link your accounts from Udemy, Coursera, Skill India Digital, NPTEL, and more
                </p>
                <Button className="w-full" disabled>
                  Coming Soon
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 rounded-lg p-3">
                <FileCheck className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">View Credentials</h3>
                <p className="text-gray-600 text-sm mb-4">
                  See all your micro-credentials in one unified timeline
                </p>
                <Button className="w-full" disabled>
                  Coming Soon
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Stackability Analysis</h3>
                <p className="text-gray-600 text-sm mb-4">
                  AI-powered analysis of your skills and recommended pathways
                </p>
                <Button className="w-full" disabled>
                  Coming Soon
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 rounded-lg p-3">
                <GraduationCap className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Learning Pathways</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Discover courses and credentials to complete your skill journey
                </p>
                <Button className="w-full" disabled>
                  Coming Soon
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Status */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-yellow-900">
            Complete Your Profile
          </h3>
          <p className="text-yellow-800 text-sm mb-4">
            Link your DigiLocker and verify your Aadhaar to unlock full platform features
          </p>
          <div className="flex gap-3">
            <Button variant="outline" disabled>
              Link DigiLocker
            </Button>
            <Button variant="outline" disabled>
              Verify Aadhaar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
