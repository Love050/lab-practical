import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { 
  ArrowLeft, Award, Download, Share2, CheckCircle,
  Calendar, User, FileText, Shield, ExternalLink 
} from 'lucide-react';

const CertificateView = () => {
  const { certificateId } = useParams();
  const { user } = useAuth();
  const { certificates, machines } = useApp();
  const navigate = useNavigate();
  const certificateRef = useRef();

  // For demo, create a certificate if it doesn't exist
  const certificate = certificates.find(c => c.id === certificateId) || {
    id: certificateId,
    userId: user.id,
    userName: user.name,
    machineId: 'cnc-001',
    machineName: 'CNC Milling Machine',
    issueDate: new Date().toISOString(),
    score: 92,
    verificationCode: `CERT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
  };

  const machine = machines.find(m => m.id === certificate.machineId);
  const issueDate = new Date(certificate.issueDate);
  const expiryDate = new Date(issueDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + 2); // Valid for 2 years

  const verificationUrl = `${window.location.origin}/verify/${certificate.verificationCode}`;

  const handleDownload = () => {
    // In a real app, this would generate a PDF
    alert('Certificate download functionality would generate a PDF here');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${certificate.machineName} Certification`,
        text: `I've been certified for ${certificate.machineName}!`,
        url: verificationUrl
      }).catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(verificationUrl);
      alert('Verification link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </button>
            <div className="flex gap-3">
              <button
                onClick={handleShare}
                className="btn-secondary flex items-center gap-2"
              >
                <Share2 size={18} />
                Share
              </button>
              <button
                onClick={handleDownload}
                className="btn-primary flex items-center gap-2"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Certificate Card */}
        <div ref={certificateRef} className="card mb-8 overflow-hidden animate-scale-in">
          {/* Certificate Header with Pattern */}
          <div className="bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 p-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-20 -translate-y-20"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-20 translate-y-20"></div>
            </div>
            <div className="relative text-center text-white">
              <div className="inline-block bg-white p-4 rounded-full mb-4">
                <Award className="text-primary-600" size={48} />
              </div>
              <h1 className="text-4xl font-bold mb-2">Certificate of Completion</h1>
              <p className="text-primary-100 text-lg">Lab Training & Safety Certification</p>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="p-12">
            <div className="text-center mb-8">
              <p className="text-gray-600 text-lg mb-4">This is to certify that</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{certificate.userName}</h2>
              <p className="text-gray-600 text-lg mb-2">has successfully completed the training and certification for</p>
              <h3 className="text-3xl font-bold text-primary-600 mb-6">
                {machine?.thumbnail} {certificate.machineName}
              </h3>
              <div className="flex justify-center gap-8 text-sm text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary-600" />
                  <span>Issued: {issueDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary-600" />
                  <span>Valid Until: {expiryDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-success-600" />
                  <span>Score: {certificate.score}%</span>
                </div>
              </div>
            </div>

            {/* Competencies */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h4 className="font-bold text-lg mb-4 text-gray-900">Certified Competencies:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Machine operation and safety protocols',
                  'Emergency procedures and risk management',
                  'Proper equipment setup and configuration',
                  'Maintenance and troubleshooting',
                  'Safety equipment and PPE usage',
                  'Standard operating procedures (SOPs)'
                ].map((competency, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="text-success-600 flex-shrink-0 mt-1" size={18} />
                    <span className="text-gray-700">{competency}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification Section */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Digital Signature</p>
                    <div className="text-3xl font-bold text-primary-600 italic">
                      Lab Training Authority
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Authorized Training Officer</p>
                  </div>
                  
                  <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Shield className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="font-semibold text-primary-900 mb-1">Verification Code</p>
                        <p className="font-mono text-lg text-primary-700">{certificate.verificationCode}</p>
                        <p className="text-sm text-primary-600 mt-2">
                          Scan QR code or visit verification portal to authenticate
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ml-8 text-center">
                  <div className="bg-white p-4 rounded-lg border-4 border-primary-600 shadow-lg">
                    <QRCodeSVG 
                      value={verificationUrl}
                      size={160}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Scan to verify</p>
                </div>
              </div>
            </div>

            {/* Certificate ID */}
            <div className="text-center mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">Certificate ID: {certificate.id}</p>
            </div>
          </div>
        </div>

        {/* Verification Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Shield className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Verify This Certificate</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Employers and institutions can verify the authenticity of this certificate online.
                </p>
                <button className="text-primary-600 hover:text-primary-800 font-medium text-sm flex items-center gap-2">
                  <ExternalLink size={16} />
                  Go to Verification Portal
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-success-100 p-3 rounded-lg">
                <FileText className="text-success-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Certificate Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="badge badge-success">Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Validity:</span>
                    <span className="font-medium">2 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Renewal:</span>
                    <span className="font-medium">{expiryDate.toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Actions */}
        <div className="mt-8 card bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-2">Share Your Achievement</h3>
              <p className="text-gray-600">Let others know about your new certification</p>
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary">
                Add to LinkedIn
              </button>
              <button className="btn-primary">
                Share on Social Media
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateView;
