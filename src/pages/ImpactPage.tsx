import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Tractor,
  Heart,
  Rocket,
  TrendingUp,
  MapPin,
  BarChart3,
  Activity,
  Globe,
} from 'lucide-react';
import { impactData } from '../data/mockData';

export default function ImpactPage() {
  const [animatedValues, setAnimatedValues] = useState({
    students: 0,
    farmers: 0,
    women: 0,
    entrepreneurs: 0,
  });

  useEffect(() => {
    const targets = {
      students: impactData.studentsSupported,
      farmers: impactData.farmersAssisted,
      women: impactData.womenEmpowered,
      entrepreneurs: impactData.entrepreneursGuided,
    };

    const animateValue = (key: keyof typeof targets, target: number) => {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        setAnimatedValues((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, duration / steps);
    };

    setTimeout(() => animateValue('students', targets.students), 100);
    setTimeout(() => animateValue('farmers', targets.farmers), 200);
    setTimeout(() => animateValue('women', targets.women), 300);
    setTimeout(() => animateValue('entrepreneurs', targets.entrepreneurs), 400);
  }, []);

  const impactCategories = [
    {
      label: 'Students Supported',
      value: animatedValues.students,
      icon: Users,
      color: 'text-primary-500',
      bg: 'bg-primary-50',
      fill: '#0F4C81',
    },
    {
      label: 'Farmers Assisted',
      value: animatedValues.farmers,
      icon: Tractor,
      color: 'text-success-500',
      bg: 'bg-success-50',
      fill: '#22C55E',
    },
    {
      label: 'Women Empowered',
      value: animatedValues.women,
      icon: Heart,
      color: 'text-pink-500',
      bg: 'bg-pink-50',
      fill: '#EC4899',
    },
    {
      label: 'Entrepreneurs Guided',
      value: animatedValues.entrepreneurs,
      icon: Rocket,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
      fill: '#8B5CF6',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success-50 rounded-full mb-4">
            <Globe className="w-4 h-4 text-success-500" />
            <span className="text-sm font-medium text-success-600">Making a Difference</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Impact</h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Real numbers representing real citizens who found and accessed government welfare through SchemeSathi AI
          </p>
        </motion.div>

        {/* Main Impact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {impactCategories.map((category, index) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 ${category.bg} rounded-xl flex items-center justify-center`}>
                  <category.icon className={`w-7 h-7 ${category.color}`} />
                </div>
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-3xl font-bold text-gray-900"
                  >
                    {animatedValues[category.label === 'Students Supported' ? 'students' : category.label === 'Farmers Assisted' ? 'farmers' : category.label === 'Women Empowered' ? 'women' : 'entrepreneurs'].toLocaleString()}+
                  </motion.div>
                  <div className="text-sm text-gray-500">{category.label}</div>
                </div>
              </div>
              {/* Mini Progress Bar */}
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: category.fill }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Monthly Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Monthly Growth</h3>
                <p className="text-sm text-gray-500">Citizens assisted over time</p>
              </div>
              <div className="flex items-center gap-2 text-success-500">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">+12.5%</span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-40">
              {impactData.monthlyGrowth.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${value}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-primary-500 to-accent-500 rounded-t-lg relative group min-w-[20px]"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded shadow">
                      {value}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
            </div>
          </motion.div>

          {/* State-wise Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Regional Impact</h3>
                <p className="text-sm text-gray-500">Top contributing states</p>
              </div>
              <MapPin className="w-5 h-5 text-gray-400" />
            </div>

            <div className="space-y-4">
              {impactData.stateDistribution.map((state, index) => (
                <div key={state.state}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{state.state}</span>
                    <span className="text-sm text-gray-500">{state.count.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(state.count / 5200) * 100}%` }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-accent-500 to-success-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Real Stories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card bg-gradient-to-br from-primary-50 to-accent-50"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Success Stories</h3>
            <p className="text-gray-600">Real impact, real lives transformed</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Priya Sharma',
                location: 'Rajasthan',
                scheme: 'PM Scholarship',
                quote: 'I never knew I was eligible for multiple education scholarships. Now my MBA is fully funded.',
                avatar: 'P',
                color: 'bg-primary-500',
              },
              {
                name: 'Ramesh Kumar',
                location: 'Maharashtra',
                scheme: 'Skill India',
                quote: 'The AI guided me to IT certifications. I landed a job with 3x higher salary.',
                avatar: 'R',
                color: 'bg-success-500',
              },
              {
                name: 'Anjali Devi',
                location: 'Uttar Pradesh',
                scheme: 'PM Mudra Yojana',
                quote: 'Started my small business with the help of mudra loan. Now I employ 5 people.',
                avatar: 'A',
                color: 'bg-purple-500',
              },
            ].map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 ${story.color} rounded-full flex items-center justify-center text-white font-semibold`}
                  >
                    {story.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{story.name}</div>
                    <div className="text-sm text-gray-500">{story.location}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm italic mb-4">"{story.quote}"</p>
                <div className="text-xs text-accent-600 font-medium">{story.scheme}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">Join thousands of citizens benefiting from welfare schemes</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/dashboard'}
            className="btn-primary inline-flex items-center gap-2"
          >
            <BarChart3 className="w-5 h-5" />
            Check Your Eligibility
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
