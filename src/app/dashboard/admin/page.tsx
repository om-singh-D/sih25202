'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Users, BarChart, FileCheck, Settings, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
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
    if (parsedUser.role !== 'admin') {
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
                <p className="text-xs text-gray-600">NCVET Administrator</p>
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
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            National regulator for micro-credentials - NCVET
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <h3 className="text-sm font-medium text-gray-600">Total Users</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">15,247</p>
            <p className="text-sm text-green-600 mt-1">+342 this week</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-8 h-8 text-green-600" />
              <h3 className="text-sm font-medium text-gray-600">Accredited Providers</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">89</p>
            <p className="text-sm text-blue-600 mt-1">12 pending review</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileCheck className="w-8 h-8 text-purple-600" />
              <h3 className="text-sm font-medium text-gray-600">Credentials Issued</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">43,892</p>
            <p className="text-sm text-purple-600 mt-1">+1,234 this month</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-8 h-8 text-orange-600" />
              <h3 className="text-sm font-medium text-gray-600">Pending Reviews</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">27</p>
            <p className="text-sm text-orange-600 mt-1">Requires attention</p>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="mb-8 bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {[
              { action: 'New provider accreditation request', entity: 'IIT Bombay - Continuing Education', time: '2 hours ago', status: 'pending' },
              { action: 'Credential audit completed', entity: 'NSDC Training Partner Network', time: '5 hours ago', status: 'completed' },
              { action: 'Provider approved', entity: 'Coursera India', time: '1 day ago', status: 'approved' },
              { action: 'Compliance report generated', entity: 'Q3 2025 Platform Analytics', time: '2 days ago', status: 'completed' },
              { action: 'User milestone reached', entity: '15,000 registered learners', time: '3 days ago', status: 'info' }
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'pending' ? 'bg-orange-500' :
                    activity.status === 'approved' ? 'bg-green-500' :
                    activity.status === 'completed' ? 'bg-blue-500' : 'bg-gray-500'
                  }`} />
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.entity}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 rounded-lg p-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">User Management</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Manage learners, employers, and providers
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 rounded-lg p-3">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Accredit Providers</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Review and approve provider applications
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 rounded-lg p-3">
                <BarChart className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Analytics & Reports</h3>
                <p className="text-gray-600 text-sm mb-4">
                  View platform analytics and generate reports
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 rounded-lg p-3">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Quality Assurance</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Conduct audits and ensure compliance
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-100 rounded-lg p-3">
                <FileCheck className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Credential Management</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Oversee all issued credentials
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 rounded-lg p-3">
                <Settings className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Platform Settings</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Configure system settings and policies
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
