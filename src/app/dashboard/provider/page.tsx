'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GraduationCap, Award, Users, FileCheck, ShieldCheck, Bell } from 'lucide-react';

export default function ProviderDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!userData || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'provider') {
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
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              PramanSetu
            </Link>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-gray-600">{user?.organization}</p>
              </div>
              <Button onClick={handleLogout} variant="outline" size="sm">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Provider Dashboard
          </h1>
          <p className="text-gray-600">
            Issue and manage micro-credentials
          </p>
        </div>

        {!user?.isAccredited && (
          <div className="mb-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-yellow-600 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2 text-yellow-900">
                  Accreditation Pending
                </h3>
                <p className="text-yellow-800 text-sm mb-4">
                  Your institution is under review by NCVET. You'll be able to issue credentials once approved.
                </p>
                <Button variant="outline" disabled>
                  Accreditation Status
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-8 h-8 text-blue-600" />
              <h3 className="text-sm font-medium text-gray-600">Credentials Issued</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">1,247</p>
            <p className="text-sm text-blue-600 mt-1">+87 this month</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8 text-green-600" />
              <h3 className="text-sm font-medium text-gray-600">Enrollments</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">3,456</p>
            <p className="text-sm text-green-600 mt-1">245 active learners</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileCheck className="w-8 h-8 text-purple-600" />
              <h3 className="text-sm font-medium text-gray-600">Verifications</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">892</p>
            <p className="text-sm text-purple-600 mt-1">15 pending requests</p>
          </div>
        </div>

        {/* Recent Credentials Issued */}
        <div className="mb-8 bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-4">Recently Issued Credentials</h3>
          <div className="space-y-4">
            {[
              { learner: 'Rajesh Verma', course: 'Advanced JavaScript Programming', level: 'NSQF Level 6', date: 'Oct 11, 2025', id: 'CRD-2025-10342' },
              { learner: 'Anita Singh', course: 'Digital Marketing Mastery', level: 'NSQF Level 5', date: 'Oct 10, 2025', id: 'CRD-2025-10341' },
              { learner: 'Vikram Mehta', course: 'Data Science Fundamentals', level: 'NSQF Level 7', date: 'Oct 9, 2025', id: 'CRD-2025-10340' },
              { learner: 'Deepa Nair', course: 'UI/UX Design Essentials', level: 'NSQF Level 5', date: 'Oct 8, 2025', id: 'CRD-2025-10339' }
            ].map((credential, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium">{credential.learner}</p>
                    <p className="text-sm text-gray-600">{credential.course}</p>
                    <p className="text-xs text-gray-500 mt-1">{credential.id} • {credential.date}</p>
                  </div>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{credential.level}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 rounded-lg p-3">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Issue Credentials</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Create and issue micro-credentials to your learners
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 rounded-lg p-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Manage Enrollments</h3>
                <p className="text-gray-600 text-sm mb-4">
                  View and manage learner enrollments
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 rounded-lg p-3">
                <FileCheck className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Verification Requests</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Respond to credential verification requests
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 rounded-lg p-3">
                <Bell className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Notifications</h3>
                <p className="text-gray-600 text-sm mb-4">
                  View enrollment and verification alerts
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
