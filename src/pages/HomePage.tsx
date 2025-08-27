import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import MobileHeader from '../components/MobileHeader';
import DashboardContent from '../components/DashboardContent';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ForGamers from '../components/ForGamers';
import ForDevelopers from '../components/ForDevelopers';
import ForInfluencers from '../components/ForInfluencers';
import Features from '../components/Features';
import Footer from '../components/Footer';

const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'landing'>('dashboard');
  const [activeSection, setActiveSection] = useState('dashboard');

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSectionChange = (section: string) => {
    console.log('Section change requested:', section); // Debug log
    setActiveSection(section);
    if (section === 'landing') {
      setCurrentView('landing');
    } else {
      setCurrentView('dashboard');
    }
  };

  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:via-blue-900 dark:to-gray-900 transition-all duration-500">
        <Header />
        <main>
          <Hero />
          <ForGamers />
          <ForDevelopers />
          <ForInfluencers />
          <Features />
        </main>
        <Footer />
        
        {/* Back to Dashboard Button */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors z-50"
          title="Back to Dashboard"
        >
          📊
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={toggleSidebar} 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Mobile Header */}
        <MobileHeader onMenuToggle={toggleSidebar} />
        
        {/* Dashboard Content */}
        <main className="pt-16 md:pt-0 min-h-screen">
          <DashboardContent activeSection={activeSection} />
        </main>
      </div>
    </div>
  );
};

export default HomePage;