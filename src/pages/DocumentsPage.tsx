import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Upload,
  ArrowRight,
  Shield,
  CreditCard,
  Building2,
  GraduationCap,
  FileSpreadsheet,
  MapPin,
} from 'lucide-react';
import { documents } from '../data/mockData';

interface DocumentsPageProps {
  onNavigate: (page: string) => void;
}

const documentIcons: Record<string, React.ElementType> = {
  CreditCard,
  Building2,
  GraduationCap,
  FileSpreadsheet,
  MapPin,
  FileText,
};

export default function DocumentsPage({ onNavigate }: DocumentsPageProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const readinessScore = 85;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (animatedScore < readinessScore) {
        setAnimatedScore((prev) => Math.min(prev + 1, readinessScore));
      }
    }, 20);
    return () => clearTimeout(timer);
  }, [animatedScore]);

  const availableDocs = documents.filter((d) => d.status === 'available');
  const missingDocs = documents.filter((d) => d.status === 'missing');
  const pendingDocs = documents.filter((d) => d.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-success-600 mb-2">
            <Shield className="w-4 h-4" />
            <span>Document Readiness Check</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Application Readiness</h1>
          <p className="text-gray-600 mt-2">
            Review your document status and prepare for scheme applications
          </p>
        </motion.div>

        {/* Main Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card bg-gradient-to-br from-white to-primary-50/30 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Circular Progress */}
            <div className="relative">
              <svg className="w-48 h-48 transform -rotate-90">
                {/* Background circle */}
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="12"
                />
                {/* Progress circle */}
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${(animatedScore / 100) * 553} 553`}
                  style={{
                    transition: 'stroke-dasharray 0.5s ease',
                  }}
                />
                {/* Gradient overlay */}
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22C55E" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-5xl font-bold text-gray-900"
                >
                  {animatedScore}%
                </motion.span>
                <span className="text-sm text-gray-500">Ready</span>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                You're almost ready to apply!
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Documents Available', value: availableDocs.length, total: documents.length, color: 'bg-success-500' },
                  { label: 'Documents Missing', value: missingDocs.length, total: documents.length, color: 'bg-error-500' },
                  { label: 'Pending Verification', value: pendingDocs.length, total: documents.length, color: 'bg-yellow-500' },
                  { label: 'Ready to Apply', value: 2, total: 5, color: 'bg-accent-500' },
                ].map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{stat.label}</span>
                      <span className="text-sm font-medium text-gray-900">
                        {stat.value}/{stat.total}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.value / stat.total) * 100}%` }}
                        transition={{ delay: 0.3 }}
                        className={`h-full rounded-full ${stat.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Documents Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Available Documents */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-success-500" />
              <h2 className="text-lg font-semibold text-gray-900">Available Documents</h2>
              <span className="text-sm text-gray-500">({availableDocs.length})</span>
            </div>
            <div className="space-y-3">
              {availableDocs.map((doc, index) => {
                const IconComponent = documentIcons[doc.icon] || FileText;
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="card border-l-4 border-l-success-500"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-success-50 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-success-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{doc.name}</h3>
                        <p className="text-sm text-success-600 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Verified and ready
                        </p>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium text-primary-500 hover:bg-primary-50 rounded-lg transition-colors">
                        View
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Missing Documents */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-error-500" />
              <h2 className="text-lg font-semibold text-gray-900">Missing Documents</h2>
              <span className="text-sm text-gray-500">({missingDocs.length})</span>
            </div>
            <div className="space-y-3">
              {missingDocs.map((doc, index) => {
                const IconComponent = documentIcons[doc.icon] || FileText;
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="card border-l-4 border-l-error-500"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-error-50 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-error-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{doc.name}</h3>
                        <p className="text-sm text-error-600 flex items-center gap-1">
                          <XCircle className="w-4 h-4" />
                          Required for 2 schemes
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-accent flex items-center gap-2 text-sm"
                      >
                        <Upload className="w-4 h-4" />
                        Upload
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}

              {/* Pending Documents */}
              {pendingDocs.map((doc, index) => {
                const IconComponent = documentIcons[doc.icon] || FileText;
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="card border-l-4 border-l-yellow-500"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{doc.name}</h3>
                        <p className="text-sm text-yellow-600 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Under verification
                        </p>
                      </div>
                      <div className="text-sm text-gray-500">2 days left</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Helpful Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 card bg-accent-50/50"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-accent-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Quick Tip</h3>
              <p className="text-sm text-gray-600">
                Income Certificate and Domicile Certificate are required for most welfare schemes.
                You can apply for both online through the single window portal in most states.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                  Apply for Income Certificate
                </button>
                <span className="text-gray-300">|</span>
                <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                  Apply for Domicile Certificate
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('roadmap')}
            className="btn-primary inline-flex items-center gap-2"
          >
            View Application Roadmap
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
