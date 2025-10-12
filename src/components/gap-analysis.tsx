'use client';

import { Target, TrendingUp, ArrowRight, CheckCircle, Clock, Award, Brain, Sparkles, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GapAnalysisProps {
  onBack: () => void;
}

export default function GapAnalysis({ onBack }: GapAnalysisProps) {
  const analysis = {
    currentRole: 'Data Analyst',
    targetRole: 'Senior Data Scientist',
    currentLevel: 7,
    targetLevel: 8,
    timeEstimate: '6-9 months',
    confidenceScore: 87
  };

  const gaps = [
    {
      skill: 'Advanced Machine Learning',
      importance: 'Critical',
      currentProficiency: 60,
      targetProficiency: 90,
      gap: 30
    },
    {
      skill: 'Big Data Technologies',
      importance: 'High',
      currentProficiency: 45,
      targetProficiency: 85,
      gap: 40
    },
    {
      skill: 'Deep Learning & Neural Networks',
      importance: 'Critical',
      currentProficiency: 30,
      targetProficiency: 80,
      gap: 50
    },
    {
      skill: 'MLOps & Model Deployment',
      importance: 'High',
      currentProficiency: 40,
      targetProficiency: 75,
      gap: 35
    }
  ];

  const recommendations = [
    {
      title: 'Advanced Machine Learning Specialization',
      provider: 'Coursera (Stanford University)',
      duration: '3 months',
      level: 'NSQF Level 8',
      skills: ['Neural Networks', 'Deep Learning', 'TensorFlow', 'Model Optimization'],
      priority: 'High',
      bridgesGap: ['Advanced Machine Learning', 'Deep Learning & Neural Networks'],
      creditsToward: 'Senior Data Scientist qualification'
    },
    {
      title: 'Big Data Technologies with Apache Spark',
      provider: 'NPTEL (IIT Madras)',
      duration: '12 weeks',
      level: 'NSQF Level 7',
      skills: ['Apache Spark', 'Hadoop', 'Data Pipeline', 'Distributed Computing'],
      priority: 'High',
      bridgesGap: ['Big Data Technologies'],
      creditsToward: 'Senior Data Scientist qualification'
    },
    {
      title: 'MLOps: Machine Learning Operations',
      provider: 'Udemy',
      duration: '6 weeks',
      level: 'NSQF Level 7',
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'Model Monitoring', 'AWS SageMaker'],
      priority: 'Medium',
      bridgesGap: ['MLOps & Model Deployment'],
      creditsToward: 'Senior Data Scientist qualification'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-2xl font-bold">AI-Powered Career Gap Analysis</h2>
            </div>
            <p className="text-purple-100">
              Personalized roadmap to achieve your career goals
            </p>
          </div>
          <Button onClick={onBack} variant="secondary" size="sm">
            Back to Skills
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-purple-200 text-sm mb-1">Current Position</p>
            <p className="text-xl font-semibold">{analysis.currentRole}</p>
            <p className="text-purple-200 text-sm">NSQF Level {analysis.currentLevel}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-purple-200 text-sm mb-1">Target Position</p>
            <p className="text-xl font-semibold">{analysis.targetRole}</p>
            <p className="text-purple-200 text-sm">NSQF Level {analysis.targetLevel}</p>
          </div>
        </div>
      </div>

      {/* Analysis Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
        <div className="flex items-start gap-3">
          <Brain className="w-6 h-6 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-blue-900 mb-2">Analysis Summary</h3>
            <p className="text-blue-800 text-sm mb-3">
              Our AI has analyzed your current profile against the requirements for {analysis.targetRole}. 
              Based on your existing credentials and the target role requirements, we've identified key 
              qualification gaps and created a personalized learning pathway to help you reach your goal.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-700">Estimated Time</p>
                  <p className="font-semibold text-blue-900">{analysis.timeEstimate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-700">Match Confidence</p>
                  <p className="font-semibold text-blue-900">{analysis.confidenceScore}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Gaps Identified */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Qualification Gaps Identified</h3>
        <div className="space-y-3">
          {gaps.map((gap, idx) => (
            <div key={idx} className="bg-white rounded-lg border p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{gap.skill}</h4>
                  <span className={`inline-block text-xs px-2 py-1 rounded-full mt-1 ${
                    gap.importance === 'Critical' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {gap.importance} Priority
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-red-600">{gap.gap}%</p>
                  <p className="text-xs text-gray-600">Gap</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">Current: {gap.currentProficiency}%</span>
                    <span className="text-gray-600">Target: {gap.targetProficiency}%</span>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="absolute h-2 bg-blue-500 rounded-full"
                      style={{ width: `${gap.currentProficiency}%` }}
                    />
                    <div 
                      className="absolute h-2 bg-green-500 rounded-full opacity-30"
                      style={{ width: `${gap.targetProficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Learning Path */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold">Recommended Micro-Credentials</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          These credentials will bridge your qualification gap and help you reach the next level. 
          They're specifically chosen based on industry requirements and your current skill profile.
        </p>

        <div className="space-y-4">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="bg-white rounded-lg border-2 border-purple-200 p-5 hover:border-purple-400 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Award className="w-5 h-5 text-purple-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{rec.title}</h4>
                      <p className="text-sm text-gray-600">{rec.provider}</p>
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  rec.priority === 'High' 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {rec.priority} Priority
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                <div>
                  <p className="text-gray-600">Duration</p>
                  <p className="font-medium text-gray-900">{rec.duration}</p>
                </div>
                <div>
                  <p className="text-gray-600">NSQF Level</p>
                  <p className="font-medium text-gray-900">{rec.level}</p>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-600 mb-2">Skills you'll gain:</p>
                <div className="flex flex-wrap gap-2">
                  {rec.skills.map((skill, skillIdx) => (
                    <span key={skillIdx} className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-green-800 font-medium mb-1">
                      Bridges gaps in: {rec.bridgesGap.join(', ')}
                    </p>
                    <p className="text-xs text-green-700">
                      Credits toward: {rec.creditsToward}
                    </p>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Start Learning Path
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-5">
        <div className="flex items-start gap-3">
          <div className="bg-green-100 rounded-lg p-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Your Personalized Roadmap</h3>
            <p className="text-gray-700 text-sm mb-3">
              By completing these recommended micro-credentials, you'll bridge the qualification gap and 
              be well-positioned for your target role of {analysis.targetRole}. Our AI will continue to 
              monitor your progress and adjust recommendations as you advance.
            </p>
            <div className="flex items-center gap-2 text-sm text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">Estimated timeline: {analysis.timeEstimate} with regular study</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
