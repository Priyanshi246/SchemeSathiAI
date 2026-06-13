import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Target,
  Lightbulb,
  FileText,
  Map,
  TrendingUp,
  CheckCircle2,
  Loader2,
  Bot,
  ArrowRight,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { agents } from '../data/mockData';

interface ExecutionPageProps {
  onNavigate: (page: string) => void;
}

type AgentStatus = 'pending' | 'running' | 'completed';

interface AgentLog {
  agent: string;
  message: string;
  timestamp: Date;
}

const agentIcons = [User, Target, Lightbulb, FileText, Map, TrendingUp];

const executionSteps = [
  { id: '1', messages: [
    'Extracting demographic information...',
    'Detected: Age 22, Gender Male',
    'Detected: State Rajasthan, Income 2L',
    'Profile extraction complete'
  ]},
  { id: '2', messages: [
    'Scanning scheme database...',
    'Checking PM Internship eligibility...',
    'Checking Skill India eligibility...',
    'Checking PM Awas eligibility...',
    '5 high-match schemes found'
  ]},
  { id: '3', messages: [
    'Analyzing eligibility factors...',
    'Age criteria: PASS',
    'Income criteria: PASS',
    'Education criteria: PASS',
    'Explanations generated'
  ]},
  { id: '4', messages: [
    'Scanning document requirements...',
    'Aadhaar Card: Available',
    'Student ID: Available',
    'Income Certificate: Missing',
    'Readiness score: 75%'
  ]},
  { id: '5', messages: [
    'Creating application timeline...',
    'Prioritizing by deadline...',
    'Generating document checklist...',
    'Roadmap ready'
  ]},
  { id: '6', messages: [
    'Analyzing life events...',
    'Graduation expected: 2025',
    'Employment opportunity: High',
    'Recommending future schemes...',
    'Predictions complete'
  ]},
];

export default function ExecutionPage({ onNavigate }: ExecutionPageProps) {
  const [agentStatuses, setAgentStatuses] = useState<Record<string, AgentStatus>>({
    '1': 'pending',
    '2': 'pending',
    '3': 'pending',
    '4': 'pending',
    '5': 'pending',
    '6': 'pending',
  });
  const [currentAgent, setCurrentAgent] = useState(0);
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentAgent >= agents.length) {
      setIsComplete(true);
      return;
    }

    const agentId = agents[currentAgent].id;
    setAgentStatuses((prev) => ({ ...prev, [agentId]: 'running' }));

    const messages = executionSteps[currentAgent].messages;
    let messageIndex = 0;

    const messageInterval = setInterval(() => {
      if (messageIndex < messages.length) {
        setLogs((prev) => [
          ...prev,
          {
            agent: agents[currentAgent].name,
            message: messages[messageIndex],
            timestamp: new Date(),
          },
        ]);
        messageIndex++;
      } else {
        clearInterval(messageInterval);

        setTimeout(() => {
          setAgentStatuses((prev) => ({ ...prev, [agentId]: 'completed' }));
          setOverallProgress(((currentAgent + 1) / agents.length) * 100);

          setTimeout(() => {
            setCurrentAgent((prev) => prev + 1);
          }, 500);
        }, 300);
      }
    }, 600);

    return () => clearInterval(messageInterval);
  }, [currentAgent]);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary-900/20 to-transparent rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Bot className="w-5 h-5 text-accent-400" />
            </motion.div>
            <span className="text-sm text-gray-300">AI Agents Active</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            {isComplete ? 'Analysis Complete' : 'Analyzing Your Profile'}
          </h1>
          <p className="text-gray-400">
            {isComplete
              ? 'All agents have finished processing your profile'
              : 'Our AI agents are working together to find your best matches'}
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Agent Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-accent-400" />
              <span className="text-sm font-medium text-gray-400">Agent Status</span>
            </div>
            {agents.map((agent, index) => {
              const IconComponent = agentIcons[index];
              const status = agentStatuses[agent.id];

              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-4 rounded-xl border transition-all duration-300 ${
                    status === 'running'
                      ? 'bg-accent-500/10 border-accent-500/30'
                      : status === 'completed'
                      ? 'bg-success-500/5 border-success-500/20'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Agent Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center relative ${
                        status === 'running'
                          ? 'bg-accent-500/20'
                          : status === 'completed'
                          ? 'bg-success-500/20'
                          : 'bg-white/10'
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 ${
                          status === 'running'
                            ? 'text-accent-400'
                            : status === 'completed'
                            ? 'text-success-400'
                            : 'text-gray-500'
                        }`}
                      />
                      {status === 'running' && (
                        <motion.div
                          className="absolute inset-0 border-2 border-accent-400 rounded-xl"
                          animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                    </div>

                    {/* Agent Info */}
                    <div className="flex-1">
                      <h3 className="font-medium text-white">{agent.name}</h3>
                      <p className="text-xs text-gray-400">{agent.description}</p>
                    </div>

                    {/* Status Icon */}
                    <div className="flex items-center gap-2">
                      {status === 'running' && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Loader2 className="w-5 h-5 text-accent-400" />
                        </motion.div>
                      )}
                      {status === 'completed' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring' }}
                        >
                          <CheckCircle2 className="w-5 h-5 text-success-400" />
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar for Running Agent */}
                  {status === 'running' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4"
                    >
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 3, ease: 'linear' }}
                          className="h-full bg-gradient-to-r from-accent-500 to-success-500 rounded-full"
                        />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}

            {/* Overall Progress */}
            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">Overall Progress</span>
                <span className="text-sm font-medium text-accent-400">
                  {Math.round(overallProgress)}%
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${overallProgress}%` }}
                  className="h-full bg-gradient-to-r from-primary-500 via-accent-500 to-success-500 rounded-full relative"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/30"
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Live Logs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/40 rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-error-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-success-500" />
              <span className="ml-2 text-sm text-gray-400">Agent Output Console</span>
            </div>

            <div
              ref={logContainerRef}
              className="p-4 h-[500px] overflow-y-auto font-mono text-sm"
            >
              {/* Initial log */}
              <div className="flex items-start gap-2 text-gray-400">
                <span className="text-accent-400">&gt;</span>
                <span>Starting multi-agent analysis...</span>
              </div>

              <AnimatePresence>
                {logs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mt-2"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-success-400 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-accent-400">[{log.agent}]</span>
                        <span className="text-gray-300 ml-2">{log.message}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Cursor */}
              {!isComplete && (
                <motion.div
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="mt-2 flex items-start gap-2 text-gray-400"
                >
                  <span className="text-accent-400">&gt;</span>
                  <span>Processing...</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Completion Button */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-success-500/10 rounded-full border border-success-500/30 mb-6"
              >
                <Sparkles className="w-5 h-5 text-success-400" />
                <span className="text-success-400 font-medium">Analysis Complete</span>
              </motion.div>

              <div className="space-y-4">
                <p className="text-gray-400">
                  Found <span className="text-white font-semibold">5 schemes</span> matching your profile
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('results')}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  View My Results
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
