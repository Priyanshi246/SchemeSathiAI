import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Play,
  ArrowRight,
  Users,
  Building2,
  Target,
  Clock,
  EyeOff,
  Network,
  FileX,
  Route,
  UserMinus,
  User,
  Target as TargetIcon,
  Lightbulb,
  FileText,
  Map,
  TrendingUp,
  Bot,
  Shield,
  Zap,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { trustStats, problems } from '../data/mockData';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const agentFlow = [
  { id: 'citizen', name: 'Citizen', icon: User, color: '#0F4C81' },
  { id: 'profiling', name: 'Profiling Agent', icon: User, color: '#2563EB' },
  { id: 'eligibility', name: 'Eligibility Agent', icon: TargetIcon, color: '#06B6D4' },
  { id: 'explainability', name: 'Explainability Agent', icon: Lightbulb, color: '#22C55E' },
  { id: 'document', name: 'Document Agent', icon: FileText, color: '#F59E0B' },
  { id: 'roadmap', name: 'Roadmap Agent', icon: Map, color: '#8B5CF6' },
  { id: 'lifeevent', name: 'Life Event Agent', icon: TrendingUp, color: '#EC4899' },
];

const problemIcons = [EyeOff, Network, FileX, Route, Clock, UserMinus];

export default function HomePage({ onNavigate }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwRjRDODEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMyIgY3k9IjMiIHI9IjMiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-secondary-500/20 to-success-500/20 rounded-full blur-3xl animate-float animate-delay-500" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-lg rounded-full shadow-card mb-8"
            >
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-success-600">Live AI Agents Active</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <span className="text-sm text-gray-600">30+ Government Schemes Covered</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight max-w-5xl mx-auto"
            >
              Find Every Government{' '}
              <span className="gradient-text">Benefit You're Eligible For</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              SchemeSathi AI uses multiple intelligent agents to discover schemes, verify eligibility,
              identify missing documents, and guide citizens through the complete application process.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('dashboard')}
                className="px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-all shadow-lg hover:shadow-elevated flex items-center gap-2"
              >
                Check My Eligibility
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-card flex items-center gap-2"
              >
                <Play className="w-5 h-5 text-accent-500" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Agent Flow Visualization */}
            <motion.div
              variants={itemVariants}
              className="mt-16 lg:mt-24"
            >
              <div className="relative inline-flex flex-wrap justify-center items-center gap-4 lg:gap-0">
                {agentFlow.map((agent, index) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    className="relative flex items-center"
                  >
                    {/* Agent Node */}
                    <motion.div
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="relative group"
                    >
                      <div
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center shadow-lg transition-all"
                        style={{ backgroundColor: agent.color }}
                      >
                        <agent.icon className="w-7 h-7 text-white" />
                      </div>
                      {/* Tooltip */}
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        <span className="text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded shadow">
                          {agent.name}
                        </span>
                      </div>
                      {/* Pulse Effect for First Node */}
                      {index === 0 && (
                        <div
                          className="absolute inset-0 rounded-xl animate-ping"
                          style={{ backgroundColor: agent.color }}
                        />
                      )}
                    </motion.div>

                    {/* Connection Line */}
                    {index < agentFlow.length - 1 && (
                      <div className="hidden lg:flex items-center px-2">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full relative overflow-hidden">
                          <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: '100%' }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-accent-500 to-transparent"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Flow Label */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-8 text-sm text-gray-500"
              >
                6 AI Agents working together to find your benefits
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-2.5 bg-gray-400 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Trust Stats Section */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {[
                { label: 'Citizens Assisted', value: trustStats.citizensAssisted, suffix: '+', icon: Users },
                { label: 'Government Schemes', value: trustStats.schemesCovered, suffix: '+', icon: Building2 },
                { label: 'Matching Accuracy', value: trustStats.matchingAccuracy, suffix: '%', icon: Target },
                { label: 'Application Time Saved', value: trustStats.applicationTimeSaved, suffix: '%', icon: Clock },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 mb-4"
                  >
                    <stat.icon className="w-7 h-7" />
                  </motion.div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                    {stat.value.toLocaleString()}
                    <span className="text-accent-500">{stat.suffix}</span>
                  </div>
                  <div className="mt-2 text-sm text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Government Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-16 flex flex-wrap items-center justify-center gap-8"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <Shield className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-gray-600">Verified by Digital India</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <Zap className="w-5 h-5 text-accent-500" />
                <span className="text-sm text-gray-600">Powered by CDAC</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <Cpu className="w-5 h-5 text-success-500" />
                <span className="text-sm text-gray-600">AI Framework by NIC</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Section Header */}
            <motion.div variants={itemVariants} className="text-center mb-12 lg:mb-16">
              <h2 className="section-heading">Why Welfare Benefits Remain Unused</h2>
              <p className="section-subheading mx-auto mt-4">
                Millions of eligible citizens miss out on government benefits every year due to systemic barriers
              </p>
            </motion.div>

            {/* Problem Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {problems.map((problem, index) => {
                const IconComponent = problemIcons[index];
                return (
                  <motion.div
                    key={problem.title}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="card card-hover"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-4">
                      <IconComponent className="w-6 h-6 text-gray-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{problem.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{problem.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-accent-50/50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Section Header */}
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="section-heading">
                One Platform.
                <span className="gradient-text"> Six AI Agents.</span>
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">Complete Guidance.</h3>
              <p className="section-subheading mx-auto mt-4">
                Our multi-agent AI system works collaboratively to provide end-to-end welfare navigation
              </p>
            </motion.div>

            {/* Solution Workflow */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              {/* Central Connection Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-success-500" />

              {/* Steps */}
              <div className="space-y-12 lg:space-y-0">
                {[
                  {
                    step: 1,
                    title: 'Enter Your Profile',
                    description: 'Answer simple questions about your demographics, income, occupation, and goals',
                    icon: User,
                    color: '#0F4C81',
                  },
                  {
                    step: 2,
                    title: 'AI Agents Activate',
                    description: 'Six specialized AI agents collaborate to analyze your eligibility across all schemes',
                    icon: Bot,
                    color: '#2563EB',
                  },
                  {
                    step: 3,
                    title: 'Get Personalized Results',
                    description: 'View matched schemes with match scores, missing documents, and application roadmap',
                    icon: CheckCircle2,
                    color: '#22C55E',
                  },
                  {
                    step: 4,
                    title: 'Apply with Confidence',
                    description: 'Follow your personalized roadmap to successfully apply for all eligible benefits',
                    icon: Map,
                    color: '#8B5CF6',
                  },
                ].map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className={`relative lg:grid lg:grid-cols-2 lg:gap-12 ${
                      index % 2 === 0 ? '' : 'lg:direction-rtl'
                    }`}
                  >
                    <div
                      className={`lg:flex ${
                        index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start lg:col-start-2'
                      }`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`card card-hover max-w-md ${
                          index % 2 === 0 ? '' : 'lg:direction-ltr'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: step.color }}
                          >
                            <step.icon className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-500 mb-1">Step {step.step}</div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-sm text-gray-600">{step.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Center Node */}
                    <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center bg-white shadow-lg border-2"
                        style={{ borderColor: step.color }}
                      >
                        <span className="text-lg font-bold" style={{ color: step.color }}>
                          {step.step}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-16 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('dashboard')}
                className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
