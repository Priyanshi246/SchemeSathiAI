import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  FileText,
  ArrowRight,
  Calendar,
  Building2,
  Filter,
  Search,
  ChevronDown,
  ExternalLink,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { schemes } from '../data/mockData';

interface ResultsPageProps {
  onNavigate: (page: string) => void;
}

export default function ResultsPage({ onNavigate }: ResultsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [expandedScheme, setExpandedScheme] = useState<string | null>(null);

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || scheme.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const statusFilters = [
    { id: 'all', label: 'All Schemes', count: schemes.length },
    { id: 'eligible', label: 'Eligible', count: schemes.filter((s) => s.status === 'eligible').length },
    { id: 'likely', label: 'Likely', count: schemes.filter((s) => s.status === 'likely').length },
    { id: 'explore', label: 'Explore', count: schemes.filter((s) => s.status === 'explore').length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-accent-500 mb-2">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Recommendations</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Your Eligible Schemes</h1>
          <p className="text-gray-600 mt-2">
            Based on your profile, we found {schemes.length} government welfare schemes matching your eligibility criteria
          </p>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Total Matches', value: schemes.length, color: 'text-primary-500', bg: 'bg-primary-50' },
            { label: 'High Confidence', value: schemes.filter((s) => s.matchPercentage >= 90).length, color: 'text-success-500', bg: 'bg-success-50' },
            { label: 'Avg Match', value: `${Math.round(schemes.reduce((a, s) => a + s.matchPercentage, 0) / schemes.length)}%`, color: 'text-accent-500', bg: 'bg-accent-50' },
            { label: 'Ready to Apply', value: 2, color: 'text-purple-500', bg: 'bg-purple-50' },
          ].map((stat) => (
            <div key={stat.label} className="card">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search schemes..."
              className="input-field pl-12"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {statusFilters.map((filter) => (
              <motion.button
                key={filter.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedStatus(filter.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedStatus === filter.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Scheme Cards */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredSchemes.map((scheme, index) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className="card"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left Side - Match Score */}
                  <div className="flex lg:flex-col items-center lg:items-center gap-4 lg:gap-2 lg:w-32">
                    {/* Match Circle */}
                    <div className="relative w-20 h-20">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke={scheme.matchPercentage >= 90 ? '#22C55E' : scheme.matchPercentage >= 70 ? '#06B6D4' : '#F59E0B'}
                          strokeWidth="6"
                          strokeLinecap="round"
                          initial={{ strokeDasharray: '0 226' }}
                          animate={{ strokeDasharray: `${(scheme.matchPercentage / 100) * 226} 226` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold text-gray-900">{scheme.matchPercentage}%</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <span
                        className={`px-2 py-1 rounded-lg text-xs font-medium ${
                          scheme.status === 'eligible'
                            ? 'bg-success-50 text-success-600'
                            : scheme.status === 'likely'
                            ? 'bg-accent-50 text-accent-600'
                            : 'bg-yellow-50 text-yellow-600'
                        }`}
                      >
                        {scheme.status === 'eligible' ? 'Eligible' : scheme.status === 'likely' ? 'Likely' : 'Explore'}
                      </span>
                    </div>
                  </div>

                  {/* Center - Scheme Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{scheme.name}</h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                          <Building2 className="w-4 h-4" />
                          <span>{scheme.ministry}</span>
                          <span className="text-gray-300">|</span>
                          <span>{scheme.category}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500 shrink-0">
                        <Calendar className="w-4 h-4" />
                        <span>{scheme.deadline}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{scheme.description}</p>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {expandedScheme === scheme.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-4 pt-4 border-t border-gray-100"
                        >
                          {/* Benefits */}
                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Benefits</h4>
                            <ul className="grid sm:grid-cols-2 gap-2">
                              {scheme.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                  <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 shrink-0" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
</div>

                            {/* Eligibility */}
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Eligibility Criteria</h4>
                              <ul className="space-y-1">
                                {scheme.eligibility.map((crit, i) => (
                                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                    <div className="w-4 h-4 rounded-full bg-success-50 flex items-center justify-center">
                                      <CheckCircle2 className="w-3 h-3 text-success-500" />
                                    </div>
                                    <span>{crit}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Required Documents */}
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Required Documents</h4>
                              <div className="flex flex-wrap gap-2">
                                {scheme.requiredDocuments.map((doc, i) => (
                                  <span
                                    key={i}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg flex items-center gap-1"
                                  >
                                    <FileText className="w-3 h-3" />
                                    {doc}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center gap-4 pt-2">
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <TrendingUp className="w-4 h-4" />
                                <span>{scheme.beneficiaries.toLocaleString()} beneficiaries</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setExpandedScheme(expandedScheme === scheme.id ? null : scheme.id)}
                        className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        {expandedScheme === scheme.id ? 'Less Details' : 'View Details'}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expandedScheme === scheme.id ? 'rotate-180' : ''
                          }`}
                        />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 sm:flex-initial btn-primary flex items-center justify-center gap-2"
                      >
                        Apply Now
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredSchemes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No schemes found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 card bg-gradient-to-br from-primary-50 to-accent-50 border-0"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to apply?</h3>
              <p className="text-gray-600">Check your document readiness and get your application roadmap</p>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('documents')}
                className="btn-secondary"
              >
                Check Documents
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('roadmap')}
                className="btn-primary flex items-center gap-2"
              >
                View Roadmap
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
