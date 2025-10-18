// Layout.js
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import LeftNavBar from './LeftNavBar';
import TopNavBar from './TopNavBar';

const Layout = () => {
  const [isLeftNavOpen, setIsLeftNavOpen] = useState(true);

  const toggleLeftNav = () => {
    setIsLeftNavOpen(!isLeftNavOpen);
  };

  return (
    <div className="flex flex-col">
      {/* Fixed Top Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <TopNavBar onMenuToggle={toggleLeftNav} isLeftNavOpen={isLeftNavOpen} />
      </div>
      
      {/* Main content with padding to account for fixed navbar */}
      <div className="flex flex-1 pt-16">
        {/* LeftNavBar with conditional rendering and animation */}
        <div className={`
          fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] 
          transition-transform duration-300 ease-in-out
          ${isLeftNavOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <LeftNavBar />
        </div>
      
        {/* Main content area with conditional margin */}
        <div className={`flex-1 transition-all duration-300 ease-in-out ${
          isLeftNavOpen ? 'ml-16' : 'ml-0'
        }`}>
          <div className="p-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;