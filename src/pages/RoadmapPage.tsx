import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Upload,
  Send,
  Eye,
  Map,
} from 'lucide-react';
import { roadmap } from '../data/mockData';

const stepIcons = [FileText, MapPin, Upload, Send, Eye];
const stepColors = ['#0F4C81', '#2563EB', '#06B6D4', '#22C55E', '#8B5CF6'];

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-50 rounded-full mb-4">
            <Map className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-medium text-accent-600">Personalized Action Plan</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Application Roadmap</h1>
          <p className="text-gray-600 mt-2">
            Your step-by-step guide to successfully apply for eligible schemes
          </p>
        </motion.div>

        {/* Overview Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          {[
            { label: 'Total Days', value: '5', icon: Calendar },
            { label: 'Steps Left', value: '5', icon: Clock },
            { label: 'Priority Schemes', value: '2', icon: MapPin },
          ].map((stat) => (
            <div key={stat.label} className="card text-center">
              <stat.icon className="w-6 h-6 text-accent-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-[27px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-success-500" />

          {/* Steps */}
          <div className="space-y-8">
            {roadmap.map((step, index) => {
              const IconComponent = stepIcons[index];
              const color = stepColors[index];

              return (
                <motion.div
                  key={step.day}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="relative flex gap-6"
                >
                  {/* Step Number Circle */}
                  <div className="hidden md:flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                      className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 relative z-10"
                      style={{ backgroundColor: color }}
                    >
                      <IconComponent className="w-7 h-7 text-white" />
                    </motion.div>
                    {index < roadmap.length - 1 && (
                      <div className="flex-1 w-0.5 bg-gradient-to-b from-gray-200 to-gray-100 mt-4" />
                    )}
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex-1 card"
                  >
                    {/* Mobile Header */}
                    <div className="md:hidden flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <IconComponent className="w-5 h-5" style={{ color }} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Day {step.day}</div>
                        <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                      </div>
                    </div>

                    {/* Desktop Header */}
                    <div className="hidden md:flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">
                          Day {step.day}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        {step.status === 'completed' ? (
                          <CheckCircle2 className="w-5 h-5 text-success-500" />
                        ) : step.status === 'active' ? (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-3 h-3 rounded-full bg-accent-500"
                          />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-300" />
                        )}
                        <span className="text-sm text-gray-500 capitalize">{step.status}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4">{step.description}</p>

                    {/* Tasks */}
                    <div className="space-y-2">
                      {step.tasks.map((task, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          {step.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-success-500" />
                          ) : (
                            <div className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: color }} />
                            </div>
                          )}
                          <span>{task}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full sm:w-auto px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                          step.status === 'completed'
                            ? 'bg-success-50 text-success-600'
                            : step.status === 'active'
                            ? 'btn-primary'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={step.status === 'pending'}
                      >
                        {step.status === 'completed' ? (
                          <>Completed</>
                        ) : step.status === 'active' ? (
                          <>
                            Start Now
                            <ArrowRight className="w-4 h-4" />
                          </>
                        ) : (
                          <>Locked</>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 card bg-gradient-to-br from-primary-50 to-accent-50"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              After 5 days, you'll be ready to apply!
            </h3>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              Follow this roadmap and you'll have all documents ready, accounts created, and can submit applications with confidence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-accent"
              >
                Download Checklist
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary flex items-center gap-2"
              >
                Set Reminders
                <Clock className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
