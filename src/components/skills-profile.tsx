'use client';

import { Award, TrendingUp, Target, BarChart3, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SkillsProfileProps {
  onAnalyzeGap: () => void;
}

export default function SkillsProfile({ onAnalyzeGap }: SkillsProfileProps) {
  const skillAreas = [
    {
      category: 'Data Science & Analytics',
      nsqfLevel: 7,
      proficiency: 85,
      skills: ['Python', 'Machine Learning', 'Data Visualization', 'Statistical Analysis'],
      credentials: 3
    },
    {
      category: 'Web Development',
      nsqfLevel: 6,
      proficiency: 75,
      skills: ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'REST APIs'],
      credentials: 2
    },
    {
      category: 'Cloud Computing',
      nsqfLevel: 6,
      proficiency: 60,
      skills: ['AWS', 'Docker', 'Kubernetes', 'Cloud Architecture'],
      credentials: 2
    },
    {
      category: 'Project Management',
      nsqfLevel: 5,
      proficiency: 70,
      skills: ['Agile', 'Scrum', 'Team Leadership', 'Planning'],
      credentials: 1
    },
    {
      category: 'Digital Marketing',
      nsqfLevel: 5,
      proficiency: 65,
      skills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics'],
      credentials: 1
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">My Skills Profile</h2>
            <p className="text-blue-100">
              AI-powered analysis of your competencies mapped to NSQF standards
            </p>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <Brain className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-6 h-6 text-blue-600" />
            <span className="text-sm text-gray-600">Highest NSQF Level</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">Level 7</p>
          <p className="text-sm text-gray-600 mt-1">Data Science & Analytics</p>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <span className="text-sm text-gray-600">Skill Areas</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600 mt-1">Across multiple domains</p>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-6 h-6 text-purple-600" />
            <span className="text-sm text-gray-600">Avg. Proficiency</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">71%</p>
          <p className="text-sm text-gray-600 mt-1">Strong foundation built</p>
        </div>
      </div>

      {/* AI Analysis Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Brain className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-blue-900 font-medium mb-1">
              AI-Powered Competency Mapping
            </p>
            <p className="text-sm text-blue-800">
              Our AI engine has analyzed the competencies within your credentials and mapped your skills 
              directly to the National Skills Qualification Framework (NSQF). This is no longer just course 
              titles—it's nationally recognized standards of competence.
            </p>
          </div>
        </div>
      </div>

      {/* Skill Areas Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Competency Analysis by Domain</h3>
        
        {skillAreas.map((area, idx) => (
          <div key={idx} className="bg-white rounded-lg border p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{area.category}</h4>
                <p className="text-sm text-gray-600">
                  Based on {area.credentials} credential{area.credentials > 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  NSQF Level {area.nsqfLevel}
                </span>
              </div>
            </div>

            {/* Proficiency Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">Proficiency</span>
                <span className="font-medium text-gray-900">{area.proficiency}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    area.proficiency >= 80 ? 'bg-green-500' :
                    area.proficiency >= 60 ? 'bg-blue-500' :
                    'bg-yellow-500'
                  }`}
                  style={{ width: `${area.proficiency}%` }}
                />
              </div>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2">
              {area.skills.map((skill, skillIdx) => (
                <span key={skillIdx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="bg-purple-100 rounded-lg p-3">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">
              Ready to level up your career?
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Our AI can analyze your current profile against your career goals and identify 
              exactly what you need to bridge the qualification gap.
            </p>
            <Button onClick={onAnalyzeGap} className="bg-purple-600 hover:bg-purple-700">
              <Brain className="w-4 h-4 mr-2" />
              Analyze My Skill Gap
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
