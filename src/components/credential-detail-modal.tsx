'use client';

import { X, Shield, CheckCircle, ExternalLink, Calendar, Building2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CredentialDetailModalProps {
  credential: {
    name: string;
    issuer: string;
    date: string;
    level: string;
    description?: string;
    skills?: string[];
    blockchainTxId?: string;
    verifiedDate?: string;
  };
  onClose: () => void;
}

export default function CredentialDetailModal({ credential, onClose }: CredentialDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="border-b p-6 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">{credential.name}</h2>
            </div>
            <p className="text-gray-600 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              {credential.issuer}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Verification Status */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-1">Blockchain Verified</h3>
                <p className="text-sm text-green-800 mb-3">
                  This credential has been cryptographically secured and recorded on the blockchain. 
                  Its authenticity is immutable and can be verified by authorized parties at any time.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700 font-medium">Transaction ID:</span>
                    <code className="bg-white px-2 py-1 rounded text-xs font-mono">
                      {credential.blockchainTxId || '0x7f3a...9c2d'}
                    </code>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700 font-medium">Verified on Ledger:</span>
                    <span className="text-green-800">{credential.verifiedDate || 'Sep 28, 2025'}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700 font-medium">Blockchain Network:</span>
                    <span className="text-green-800">Ethereum (Polygon)</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  <Shield className="w-4 h-4 mr-2" />
                  View on Blockchain Explorer
                  <ExternalLink className="w-3 h-3 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          {/* Credential Details */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Credential Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Issue Date</p>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {credential.date}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">NSQF Level</p>
                  <p className="font-medium">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {credential.level}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 text-sm">
                {credential.description || 
                  'This credential demonstrates proficiency in key concepts and practical applications. The holder has completed all required assessments and projects to validate their competency in this domain.'}
              </p>
            </div>

            {/* Skills Acquired */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Skills & Competencies</h3>
              <div className="flex flex-wrap gap-2">
                {(credential.skills || ['Python Programming', 'Data Analysis', 'Pandas', 'NumPy', 'Data Visualization', 'Statistical Analysis']).map((skill, idx) => (
                  <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Issuer Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Issuer Information</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium mb-1">{credential.issuer}</p>
                <p className="text-sm text-gray-600 mb-2">
                  Accredited by NCVET • Verified Education Provider
                </p>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span>Accredited and Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 flex gap-3">
          <Button className="flex-1">
            <ExternalLink className="w-4 h-4 mr-2" />
            Share Credential
          </Button>
          <Button variant="outline" className="flex-1">
            Download Certificate
          </Button>
        </div>
      </div>
    </div>
  );
}
