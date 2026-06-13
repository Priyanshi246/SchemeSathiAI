import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Sparkles,
  Calendar,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Lightbulb,
  Target,
  Bot,
} from 'lucide-react';
import { lifeEvents } from '../data/mockData';

const futureSchemes = [
  {
    id: '1',
    name: 'PM Internship Program',
    description: '6-month internship with top companies',
    matchEstimate: 95,
    deadline: 'March 2025',
    icon: Briefcase,
  },
  {
    id: '2',
    name: 'Startup India Seed Fund',
    description: 'Up to ₹20 lakh seed funding for startups',
    matchEstimate: 78,
    deadline: 'Rolling',
    icon: Lightbulb,
  },
  {
    id: '3',
    name: 'Education Loan Subsidy',
    description: 'Interest subsidy on education loans',
    matchEstimate: 92,
    deadline: 'June 2025',
    icon: GraduationCap,
  },
  {
    id: '4',
    name: 'Skill Development Program',
    description: 'Free certifications in emerging tech',
    matchEstimate: 88,
    deadline: 'Open now',
    icon: Target,
  },
];

export default function OpportunitiesPage() {
  const [visibleCards, setVisibleCards] = useState<string[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  useEffect(() => {
    // Animate cards appearing one by one
    const interval = setInterval(() => {
      const nextCard = futureSchemes[visibleCards.length]?.id;
      if (nextCard) {
        setVisibleCards((prev) => [...prev, nextCard]);
      } else {
        clearInterval(interval);
      }
    }, 400);

    // Start animation after initial delay
    const timeout = setTimeout(() => {
      setVisibleCards(['1']);
    }, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [visibleCards.length]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600">Life Event Agent</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Future Opportunities</h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Based on your profile and predicted life events, our AI has identified upcoming opportunities you should prepare for
          </p>
        </motion.div>

        {/* Life Events Prediction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card bg-gradient-to-br from-purple-50 to-accent-50 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Bot className="w-8 h-8 text-purple-600" />
              </motion.div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Life Event Predictions
              </h3>
              <p className="text-gray-600 mb-4">
                Our AI has analyzed your profile and identified upcoming life milestones that unlock new opportunities.
              </p>
              <div className="flex flex-wrap gap-3">
                {lifeEvents.map((event) => (
                  <motion.button
                    key={event.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                      selectedEvent === event.id
                        ? 'bg-purple-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-purple-50'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    {event.event}
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        selectedEvent === event.id
                          ? 'bg-white/20 text-white'
                          : 'bg-purple-100 text-purple-600'
                      }`}
                    >
                      {event.probability}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Opportunity Cards */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recommended Opportunities
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <AnimatePresence>
              {futureSchemes.map((scheme, index) => (
                visibleCards.includes(scheme.id) && (
                  <motion.div
                    key={scheme.id}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="card card-hover"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor:
                            scheme.matchEstimate >= 90
                              ? '#DCFCE7'
                              : scheme.matchEstimate >= 75
                              ? '#E0F2FE'
                              : '#FEF3C7',
                        }}
                      >
                        <scheme.icon
                          className="w-6 h-6"
                          style={{
                            color:
                              scheme.matchEstimate >= 90
                                ? '#22C55E'
                                : scheme.matchEstimate >= 75
                                ? '#06B6D4'
                                : '#F59E0B',
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{scheme.name}</h3>
                          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-100">
                            <Sparkles className="w-3 h-3 text-accent-500" />
                            <span className="text-sm font-medium text-gray-700">
                              {scheme.matchEstimate}%
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{scheme.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {scheme.deadline}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-sm text-primary-500 hover:text-primary-600 font-medium flex items-center gap-1"
                          >
                            Learn more
                            <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Preparation Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            How to Prepare
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: 'Build Skills',
                description: 'Complete relevant certifications and build a portfolio',
                icon: GraduationCap,
                color: 'text-primary-500',
              },
              {
                title: 'Network',
                description: 'Connect with alumni and industry professionals',
                icon: Briefcase,
                color: 'text-accent-500',
              },
              {
                title: 'Stay Updated',
                description: 'Follow scheme announcements and deadlines',
                icon: Calendar,
                color: 'text-success-500',
              },
            ].map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 bg-gray-50 rounded-xl"
              >
                <tip.icon className={`w-8 h-8 ${tip.color} mb-2`} />
                <h4 className="font-medium text-gray-900 mb-1">{tip.title}</h4>
                <p className="text-sm text-gray-600">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Proactive Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 card bg-accent-50/50"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Enable Smart Alerts</h4>
                <p className="text-sm text-gray-600">
                  Get notified when new opportunities match your profile
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-accent whitespace-nowrap"
            >
              Enable Alerts
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
