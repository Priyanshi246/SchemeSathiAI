import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  MapPin,
  Briefcase,
  IndianRupee,
  GraduationCap,
  ArrowRight,
  Bot,
  Activity,
  Calendar,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
}

interface CitizenProfile {
  name: string;
  age: string;
  gender: string;
  state: string;
  occupation: string;
  annualIncome: string;
  education: string;
}

const statesOfIndia = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu & Kashmir',
];

const occupations = ['Student', 'Farmer', 'Business Owner', 'Salaried Employee', 'Self-Employed', 'Unemployed', 'Homemaker', 'Retired'];
const educationLevels = ['10th Pass', '12th Pass', 'Graduate', 'Post Graduate', 'Diploma', 'Professional', 'Illiterate'];

export default function DashboardPage({ onNavigate, isAuthenticated }: DashboardPageProps) {
  const [profile, setProfile] = useState<CitizenProfile>({
    name: '',
    age: '',
    gender: '',
    state: '',
    occupation: '',
    annualIncome: '',
    education: '',
  });

  const [focused, setFocused] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to agent execution screen
    onNavigate('execution');
  };

  const updateProfile = (key: keyof CitizenProfile, value: string) => {
    setProfile({ ...profile, [key]: value });
  };

  const sidebarItems = [
    { icon: Activity, label: 'Dashboard', active: true },
    { icon: Users, label: 'My Schemes', onClick: () => onNavigate('results') },
    { icon: BarChart3, label: 'Documents', onClick: () => onNavigate('documents') },
    { icon: Calendar, label: 'Roadmap', onClick: () => onNavigate('roadmap') },
    { icon: Bot, label: 'Life Events', onClick: () => onNavigate('opportunities') },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help & Support' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col fixed left-0 top-16 bottom-0 bg-white border-r border-gray-200 z-40">
        <div className="flex-1 py-6 px-4 space-y-1">
          {sidebarItems.map((item) => (
            <motion.button
              key={item.label}
              whileHover={{ x: 4 }}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                item.active
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </motion.button>
          ))}
        </div>
        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white z-50"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-bold text-gray-900">SchemeSathi</span>
                </div>
                <button onClick={() => setSidebarOpen(false)}>
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="py-6 px-4 space-y-1">
                {sidebarItems.map((item) => (
                  <motion.button
                    key={item.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (item.onClick) item.onClick();
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                      item.active
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200 sticky top-16 z-30">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="font-semibold text-gray-900">Dashboard</h1>
          <div className="w-6" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 text-sm text-primary-500 mb-2">
              <Bot className="w-4 h-4" />
              <span>AI Welfare Assistant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Welcome to Your Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
              Fill in your profile to discover government schemes you're eligible for
            </p>
          </motion.div>

          {/* Main Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            {/* Progress Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Citizen Profile</h2>
                <p className="text-sm text-gray-500">All fields are required for accurate matching</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{
                      width: `${
                        (Object.values(profile).filter(Boolean).length / 7) * 100
                      }%`,
                    }}
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                  />
                </div>
                <span className="text-sm text-gray-600">
                  {Object.values(profile).filter(Boolean).length}/7
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="label flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Enter your full name"
                    required
                    className={`input-field ${focused === 'name' ? 'ring-2 ring-primary-500' : ''}`}
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="label flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    Age
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={profile.age}
                    onChange={(e) => updateProfile('age', e.target.value)}
                    onFocus={() => setFocused('age')}
                    onBlur={() => setFocused(null)}
                    placeholder="Enter your age"
                    required
                    className={`input-field ${focused === 'age' ? 'ring-2 ring-primary-500' : ''}`}
                  />
                </div>
              </div>

              {/* Gender & State */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="label">Gender</label>
                  <div className="flex gap-3">
                    {['Male', 'Female', 'Other'].map((gender) => (
                      <motion.button
                        key={gender}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateProfile('gender', gender)}
                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                          profile.gender === gender
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {gender}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    State
                  </label>
                  <select
                    value={profile.state}
                    onChange={(e) => updateProfile('state', e.target.value)}
                    required
                    className="input-field"
                  >
                    <option value="">Select your state</option>
                    {statesOfIndia.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Occupation & Income */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="label flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    Occupation
                  </label>
                  <select
                    value={profile.occupation}
                    onChange={(e) => updateProfile('occupation', e.target.value)}
                    required
                    className="input-field"
                  >
                    <option value="">Select occupation</option>
                    {occupations.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-gray-400" />
                    Annual Family Income
                  </label>
                  <select
                    value={profile.annualIncome}
                    onChange={(e) => updateProfile('annualIncome', e.target.value)}
                    required
                    className="input-field"
                  >
                    <option value="">Select income range</option>
                    <option value="below-1">Below ₹1 Lakh</option>
                    <option value="1-3">₹1 - ₹3 Lakh</option>
                    <option value="3-5">₹3 - ₹5 Lakh</option>
                    <option value="5-8">₹5 - ₹8 Lakh</option>
                    <option value="above-8">Above ₹8 Lakh</option>
                  </select>
                </div>
              </div>

              {/* Education */}
              <div>
                <label className="label flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-gray-400" />
                  Education Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {educationLevels.map((edu) => (
                    <motion.button
                      key={edu}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateProfile('education', edu)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                        profile.education === edu
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {edu}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={Object.values(profile).some((v) => !v)}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Analyze My Eligibility
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <p className="text-center text-xs text-gray-500 mt-3">
                  Your data is encrypted and never shared with third parties
                </p>
              </div>
            </form>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid sm:grid-cols-3 gap-4 mt-8"
          >
            {[
              { label: 'Schemes Found', value: '--', icon: BarChart3, color: '#0F4C81' },
              { label: 'Documents Ready', value: '--', icon: Users, color: '#22C55E' },
              { label: 'Match Score', value: '--', icon: Activity, color: '#06B6D4' },
            ].map((stat) => (
              <div key={stat.label} className="card flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
