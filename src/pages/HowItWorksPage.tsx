import { motion } from 'framer-motion';
import {
  User,
  Target,
  Lightbulb,
  FileText,
  Map,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Clock,
} from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Enter your basic details - age, income, location, education, and occupation. Your data is encrypted and protected.',
      icon: User,
      color: '#0F4C81',
    },
    {
      number: '02',
      title: 'AI Analysis Begins',
      description: 'Our 6 specialized AI agents analyze your profile against 30+ government welfare schemes in real-time.',
      icon: Zap,
      color: '#2563EB',
    },
    {
      number: '03',
      title: 'Get Matched Schemes',
      description: 'View schemes ranked by eligibility match percentage with detailed reasons why you qualify.',
      icon: Target,
      color: '#06B6D4',
    },
    {
      number: '04',
      title: 'Understand Your Match',
      description: 'Our Explainability Agent shows exactly why you qualify or don\'t qualify for each scheme.',
      icon: Lightbulb,
      color: '#22C55E',
    },
    {
      number: '05',
      title: 'Check Document Readiness',
      description: 'See which documents you have ready and which ones you need to collect before applying.',
      icon: FileText,
      color: '#F59E0B',
    },
    {
      number: '06',
      title: 'Follow Your Roadmap',
      description: 'Get a personalized day-by-day action plan to collect documents and submit applications.',
      icon: Map,
      color: '#8B5CF6',
    },
    {
      number: '07',
      title: 'Track Future Opportunities',
      description: 'Life Event Agent predicts upcoming milestones and recommends schemes for your future.',
      icon: TrendingUp,
      color: '#EC4899',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            How <span className="gradient-text">SchemeSathi AI</span> Works
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            From profile creation to successful application - a seamless journey powered by intelligent AI agents
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-[59px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-purple-500" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 lg:gap-10"
              >
                {/* Step Number */}
                <div className="hidden lg:flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className="w-[120px] h-[120px] rounded-2xl flex flex-col items-center justify-center relative z-10"
                    style={{ backgroundColor: step.color }}
                  >
                    <step.icon className="w-10 h-10 text-white mb-2" />
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </motion.div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 w-0.5 bg-gray-200 mt-4" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="card"
                  >
                    {/* Mobile Header */}
                    <div className="lg:hidden flex items-center gap-4 mb-4">
                      <div
                        className="w-14 h-14 rounded-xl flex flex-col items-center justify-center"
                        style={{ backgroundColor: step.color }}
                      >
                        <step.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Step {step.number}</span>
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      </div>
                    </div>

                    {/* Desktop Header */}
                    <h3 className="hidden lg:block text-2xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>

                    <p className="text-gray-600">{step.description}</p>

                    {/* Benefits */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {getStepBenefits(index).map((benefit, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3 text-success-500" />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Shield,
              title: 'Privacy First',
              description: 'Your data is encrypted, never sold, and you can delete it anytime.',
              color: 'text-primary-500',
            },
            {
              icon: Clock,
              title: 'Real-time Updates',
              description: 'Scheme database is updated daily from official government sources.',
              color: 'text-accent-500',
            },
            {
              icon: CheckCircle2,
              title: 'Verified Information',
              description: 'All scheme details are verified with official government portals.',
              color: 'text-success-500',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <item.icon className={`w-10 h-10 ${item.color} mx-auto mb-4`} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function getStepBenefits(index: number): string[] {
  const benefits = [
    ['2-minute setup', 'Secure encryption', 'Profile saved'],
    ['6 AI agents', '30+ schemes', 'Instant results'],
    ['Match percentage', 'Eligibility reasons', 'Priority ranking'],
    ['Clear explanations', 'Why you qualify', 'No confusion'],
    ['Visual status', 'Missing items', 'Ready to apply'],
    ['5-day plan', 'Step-by-step', 'Reminders'],
    ['Future planning', 'Early alerts', 'Opportunity readiness'],
  ];
  return benefits[index];
}
