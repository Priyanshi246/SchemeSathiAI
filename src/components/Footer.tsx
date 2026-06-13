import { motion } from 'framer-motion';
import { Bot, Mail, Phone, MapPin, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerLinks = {
    platform: [
      { label: 'How It Works', id: 'how-it-works' },
      { label: 'Agent Network', id: 'agents' },
      { label: 'Dashboard', id: 'dashboard' },
      { label: 'Impact', id: 'impact' },
    ],
    schemes: [
      { label: 'PM Internship Scheme' },
      { label: 'Skill India Mission' },
      { label: 'Startup India' },
      { label: 'PM Awas Yojana' },
    ],
    resources: [
      { label: 'Documentation' },
      { label: 'API Access' },
      { label: 'Partner Program' },
      { label: 'Research Papers' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 cursor-pointer w-fit"
                onClick={() => onNavigate('home')}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold">SchemeSathi</span>
                  <span className="text-xl font-normal text-accent-400 ml-1">AI</span>
                </div>
              </motion.div>
              <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-md">
                From Eligibility to Application - Your AI Welfare Officer.
                Discover government schemes, verify eligibility, and get personalized guidance with our multi-agent AI platform.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Platform</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.platform.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => link.id && onNavigate(link.id)}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schemes Links */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Popular Schemes</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.schemes.map((link) => (
                  <li key={link.label}>
                    <button className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                      {link.label}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Contact</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Mail className="w-4 h-4 text-accent-500" />
                  support@schemesathi.gov.in
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Phone className="w-4 h-4 text-accent-500" />
                  1800-XXX-XXXX (Toll Free)
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin className="w-4 h-4 text-accent-500 mt-0.5" />
                  <span>MyGov India,<br />New Delhi - 110001</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Government Badge */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-tr from-orange-500 via-white to-green-600 rounded-full" />
                <span className="text-xs font-medium">Government of India Initiative</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg">
                <div className="w-6 h-6 bg-error-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">A</span>
                </div>
                <span className="text-xs font-medium">Aadhaar Verified</span>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Made with care for the citizens of India
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; 2024 SchemeSathi AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button className="hover:text-gray-300 transition-colors">Privacy Policy</button>
              <button className="hover:text-gray-300 transition-colors">Terms of Service</button>
              <button className="hover:text-gray-300 transition-colors">Accessibility</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
