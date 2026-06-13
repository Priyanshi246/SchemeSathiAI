import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import AgentsPage from './pages/AgentsPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ExecutionPage from './pages/ExecutionPage';
import ResultsPage from './pages/ResultsPage';
import DocumentsPage from './pages/DocumentsPage';
import RoadmapPage from './pages/RoadmapPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import ImpactPage from './pages/ImpactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'agents':
        return <AgentsPage />;
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} isAuthenticated={isAuthenticated} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      case 'execution':
        return <ExecutionPage onNavigate={handleNavigate} />;
      case 'results':
        return <ResultsPage onNavigate={handleNavigate} />;
      case 'documents':
        return <DocumentsPage onNavigate={handleNavigate} />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'impact':
        return <ImpactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const showNavbar = !['execution', 'login', 'signup'].includes(currentPage);
  const showFooter = !['execution', 'login', 'signup', 'dashboard'].includes(currentPage);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showNavbar && <Navbar currentPage={currentPage} onNavigate={handleNavigate} />}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {showFooter && <Footer onNavigate={handleNavigate} />}

      {/* Floating Chat Assistant - appears on all pages except execution */}
      {currentPage !== 'execution' && <ChatAssistant />}
    </div>
  );
}

export default App;
