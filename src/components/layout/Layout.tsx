import React, { useState } from 'react';
import { Navigation } from './Navigation';
// import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop layout */}
      <div className="hidden md:flex">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-sm">
          <div className="sticky top-0 h-screen overflow-y-auto">
            <Navigation isOpen={true} onToggle={() => {}} />
          </div>
        </div>
        
        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <main className="p-6 flex-1" style={{ minHeight: 'calc(100vh - 120px)' }}>
            {children}
          </main>
          {/* <Footer /> */}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden">
        <Navigation isOpen={isNavOpen} onToggle={toggleNav} />
        
        {/* Main content */}
        <div className="flex flex-col min-h-screen pt-16">
          <main className="p-4 flex-1" style={{ minHeight: 'calc(100vh - 120px)' }}>
            {children}
          </main>
          {/* <Footer /> */}
        </div>
      </div>
    </div>
  );
};