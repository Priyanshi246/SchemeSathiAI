import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Target,
  Lightbulb,
  FileText,
  Map,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock,
  Activity,
  ChevronRight,
} from 'lucide-react';
import { agents } from '../data/mockData';

const agentIcons = [User, Target, Lightbulb, FileText, Map, TrendingUp];

export default function AgentsPage() {
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % agents.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-50 rounded-full mb-6">
            <Activity className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-medium text-accent-600">Multi-Agent Architecture</span>
          </div>
          <h1 className="section-heading">AI Agent Network</h1>
          <p className="section-subheading mx-auto mt-4">
            Six specialized AI agents working collaboratively to provide comprehensive welfare guidance
          </p>
        </motion.div>

        {/* Agent Flow Visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-16 overflow-hidden"
        >
          {/* Connection Lines SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block"
            style={{ zIndex: 0 }}
          >
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F4C81" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#22C55E" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>

          {/* Agent Cards in Flow */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {agents.map((agent, index) => {
              const IconComponent = agentIcons[index];
              const isActive = cycleIndex === index || activeAgent === agent.id;

              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onHoverStart={() => setActiveAgent(agent.id)}
                  onHoverEnd={() => setActiveAgent(null)}
                  className="relative"
                >
                  {/* Connection Arrow */}
                  {index < agents.length - 1 && index !== 2 && index !== 5 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 z-10">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                      >
                        <ArrowRight className="w-6 h-6 text-gray-300" />
                      </motion.div>
                    </div>
                  )}

                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`card card-hover relative overflow-hidden ${
                      isActive ? 'ring-2 ring-accent-500 ring-offset-2' : ''
                    }`}
                  >
                    {/* Status Indicator */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <motion.div
                        animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-success-500' : 'bg-gray-300'
                        }`}
                      />
                      <span className="text-xs text-gray-500">
                        {isActive ? 'Active' : 'Ready'}
                      </span>
                    </div>

                    {/* Agent Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <motion.div
                        animate={{
                          rotate: isActive ? [0, 5, -5, 0] : 0,
                          scale: isActive ? [1, 1.05, 1] : 1,
                        }}
                        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: agent.color }}
                      >
                        <IconComponent className="w-7 h-7 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Agent {index + 1}
                        </h3>
                        <p className="text-xl font-bold text-primary-500">{agent.name}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4">{agent.description}</p>

                    {/* Capabilities */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Capabilities
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {agent.outputs.map((output, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + i * 0.05 }}
                            className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg border border-gray-200"
                          >
                            {output}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Progress Bar (shown when active) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-gray-100"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-500">Processing</span>
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="text-xs font-medium text-accent-600"
                            >
                              Active
                            </motion.span>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: agent.color }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Network Status Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Network Metrics */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Network Metrics</h3>
            <div className="space-y-4">
              {[
                { label: 'Total Agents', value: '6', status: 'active' },
                { label: 'Avg Processing Time', value: '2.3 sec', status: 'optimal' },
                { label: 'Accuracy Rate', value: '98.7%', status: 'excellent' },
                { label: 'Schemes Covered', value: '30+', status: 'growing' },
              ].map((metric, index) => (
                <div key={metric.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        metric.status === 'active'
                          ? 'bg-success-500'
                          : metric.status === 'optimal'
                          ? 'bg-accent-500'
                          : 'bg-primary-500'
                      }`}
                    />
                    <span className="text-sm text-gray-600">{metric.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Activity */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Real-time Activity</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                <span className="text-sm text-success-600">Live</span>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { action: 'Profile Analysis', time: 'Just now', user: 'Rajasthan' },
                { action: 'Eligibility Match', time: '2 min ago', user: 'Maharashtra' },
                { action: 'Document Check', time: '3 min ago', user: 'Karnataka' },
                { action: 'Roadmap Generated', time: '5 min ago', user: 'UP' },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <Activity className="w-4 h-4 text-accent-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.user} • {activity.time}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
