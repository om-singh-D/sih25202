'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Building2, Search, FileCheck, Users, BarChart, QrCode } from 'lucide-react';

export default function EmployerDashboard() {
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
    if (parsedUser.role !== 'employer') {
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
            Employer Dashboard
          </h1>
          <p className="text-gray-600">
            Search profiles and verify credentials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Search className="w-8 h-8 text-blue-600" />
              <h3 className="text-sm font-medium text-gray-600">Searches</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">156</p>
            <p className="text-sm text-blue-600 mt-1">24 this week</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileCheck className="w-8 h-8 text-green-600" />
              <h3 className="text-sm font-medium text-gray-600">Verifications</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">89</p>
            <p className="text-sm text-green-600 mt-1">12 pending</p>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8 text-purple-600" />
              <h3 className="text-sm font-medium text-gray-600">Candidates</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">342</p>
            <p className="text-sm text-purple-600 mt-1">47 shortlisted</p>
          </div>
        </div>

        {/* Recent Verifications */}
        <div className="mb-8 bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Verifications</h3>
          <div className="space-y-4">
            {[
              { candidate: 'Rahul Sharma', credential: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Oct 10, 2025', status: 'verified' },
              { candidate: 'Priya Patel', credential: 'Digital Marketing Professional', issuer: 'Google', date: 'Oct 9, 2025', status: 'verified' },
              { candidate: 'Amit Kumar', credential: 'Full Stack Development', issuer: 'Udemy', date: 'Oct 8, 2025', status: 'pending' },
              { candidate: 'Sneha Reddy', credential: 'Data Analytics Certification', issuer: 'Coursera', date: 'Oct 7, 2025', status: 'verified' }
            ].map((verification, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium">{verification.candidate}</p>
                    <p className="text-sm text-gray-600">{verification.credential} • {verification.issuer}</p>
                    <p className="text-xs text-gray-500 mt-1">{verification.date}</p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  verification.status === 'verified' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {verification.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 rounded-lg p-3">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Search Profiles</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Filter candidates by NSQF levels, skills, and issuers
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 rounded-lg p-3">
                <FileCheck className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Verify Credentials</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Request and receive blockchain-verified reports
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 rounded-lg p-3">
                <QrCode className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">QR Code Scanner</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Instant verification with QR codes
                </p>
                <Button className="w-full" disabled>Coming Soon</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 rounded-lg p-3">
                <BarChart className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Analytics</h3>
                <p className="text-gray-600 text-sm mb-4">
                  View recruitment insights and trends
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
