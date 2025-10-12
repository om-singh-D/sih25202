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
  GraduationCap,
  BarChart3,
  Target
} from 'lucide-react';
import CredentialDetailModal from '@/components/credential-detail-modal';
import SkillsProfile from '@/components/skills-profile';
import GapAnalysis from '@/components/gap-analysis';

export default function LearnerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'skills' | 'gap'>('dashboard');
  const [selectedCredential, setSelectedCredential] = useState<any>(null);

  const credentials = [
    { 
      name: 'Python for Data Science', 
      issuer: 'Coursera', 
      date: 'Sep 28, 2025', 
      level: 'NSQF Level 7',
      description: 'Comprehensive program covering Python programming, data analysis, and machine learning fundamentals.',
      skills: ['Python Programming', 'Data Analysis', 'Pandas', 'NumPy', 'Data Visualization', 'Statistical Analysis'],
      blockchainTxId: '0x7f3a9b2c8d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      verifiedDate: 'Sep 28, 2025'
    },
    { 
      name: 'Project Management Fundamentals', 
      issuer: 'LinkedIn Learning', 
      date: 'Oct 2, 2025', 
      level: 'NSQF Level 5',
      description: 'Essential project management concepts including planning, execution, monitoring, and team leadership.',
      skills: ['Project Planning', 'Agile', 'Scrum', 'Team Leadership', 'Risk Management', 'Stakeholder Management'],
      blockchainTxId: '0x8a4b0c3d9e2f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9b',
      verifiedDate: 'Oct 2, 2025'
    },
    { 
      name: 'Full Stack Web Development', 
      issuer: 'Udemy', 
      date: 'Oct 5, 2025', 
      level: 'NSQF Level 6',
      description: 'Complete web development bootcamp covering front-end and back-end technologies.',
      skills: ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'MongoDB', 'REST APIs', 'Git'],
      blockchainTxId: '0x9b5c1d4e0f3a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9c',
      verifiedDate: 'Oct 5, 2025'
    },
    { 
      name: 'Digital Marketing Fundamentals', 
      issuer: 'Google Digital Unlocked', 
      date: 'Sep 15, 2025', 
      level: 'NSQF Level 5',
      description: 'Fundamentals of digital marketing including SEO, content marketing, and social media strategies.',
      skills: ['SEO', 'Content Marketing', 'Social Media Marketing', 'Google Analytics', 'Email Marketing'],
      blockchainTxId: '0xa6c2d5e1f4a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1',
      verifiedDate: 'Sep 15, 2025'
    }
  ];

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

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-3 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Dashboard
              </div>
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-6 py-3 font-medium text-sm transition-colors ${
                activeTab === 'skills'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                My Skills Profile
              </div>
            </button>
            <button
              onClick={() => setActiveTab('gap')}
              className={`px-6 py-3 font-medium text-sm transition-colors ${
                activeTab === 'gap'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Career Pathways
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Learner Dashboard
              </h1>
              <p className="text-gray-600">
                Build and manage your unified digital credential portfolio
              </p>
            </div>

            {/* Automated Credential Pipeline Notice */}
            <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Link2 className="w-6 h-6 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Automated Credential Pipeline
                  </h3>
                  <p className="text-blue-800 text-sm">
                    Your dashboard is automatically populated with credentials from connected platforms. 
                    Our system securely connects to platforms where you learn and automatically ingests and 
                    validates your achievements in real-time—no manual uploads required!
                  </p>
                </div>
              </div>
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

            {/* Recent Credentials - Click to view details */}
            <div className="mb-8 bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold mb-4">
                Recent Credentials 
                <span className="text-sm font-normal text-gray-600 ml-2">(Click to view verification details)</span>
              </h3>
              <div className="space-y-4">
                {credentials.map((cred, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => setSelectedCredential(cred)}
                  >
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
                    <Button className="w-full" onClick={() => setActiveTab('skills')}>
                      View Skills Profile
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
                    <Button className="w-full" onClick={() => setActiveTab('gap')}>
                      Analyze Career Path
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
          </>
        )}

        {activeTab === 'skills' && (
          <SkillsProfile onAnalyzeGap={() => setActiveTab('gap')} />
        )}

        {activeTab === 'gap' && (
          <GapAnalysis onBack={() => setActiveTab('skills')} />
        )}
      </main>

      {/* Credential Detail Modal */}
      {selectedCredential && (
        <CredentialDetailModal
          credential={selectedCredential}
          onClose={() => setSelectedCredential(null)}
        />
      )}
    </div>
  );
}
