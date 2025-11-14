import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaHome, FaCreditCard, FaHistory, FaExchangeAlt, FaReceipt, FaMobile, FaCog } from 'react-icons/fa';

const LeftNavBar = ({ isCollapsed, setIsCollapsed, userName = "Raeye", userType = "Premium Customer" }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // Redirect back to login page
    navigate('/');
  };

  const navigationItems = [
    { id: 'home', label: 'Home', icon: <FaHome />, path: '/customerpage' },
    { id: 'account', label: 'Account Summary', icon: <FaCreditCard />, path: '/account' },
    { id: 'transactions', label: 'Transactions', icon: <FaHistory />, path: '/transactions' },
    { id: 'transfer', label: 'Transfer Money', icon: <FaExchangeAlt />, path: '/transfer' },
    { id: 'bills', label: 'Bill Payments', icon: <FaReceipt />, path: '/bills' },
    { id: 'recharge', label: 'Mobile Recharge', icon: <FaMobile />, path: '/recharge' },
    { id: 'settings', label: 'Settings', icon: <FaCog />, path: '/settings' },
  ];

  // Auto-detect active nav based on current path
  const getActiveNav = () => {
    const currentItem = navigationItems.find(item => 
      location.pathname === item.path || location.pathname.startsWith(item.path + '/')
    );
    return currentItem?.id || 'home';
  };

  const handleNavigation = (item) => {
    navigate(item.path);
  };

  const activeNav = getActiveNav();

  return (
    <div className={`bg-white shadow-lg border-r transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'} flex flex-col h-full`}>
      {/* Logo Section */}
      {/* <div className="flex items-center justify-between p-4 border-b">
   
        {isCollapsed && (
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center mx-auto hover:opacity-80 transition-opacity"
          >
            <span className="text-white font-bold text-sm">B</span>
          </button>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          <div className={`w-4 h-4 border-l-2 border-b-2 border-gray-600 transform transition-transform ${
            isCollapsed ? 'rotate-45' : '-rotate-135'
          }`} />
        </button>
      </div> */}

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeNav === item.id
                ? 'bg-purple-50 text-purple-700 border-r-2 border-purple-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className={`text-lg ${activeNav === item.id ? 'text-purple-600' : 'text-gray-500'}`}>
              {item.icon}
            </span>
            {!isCollapsed && (
              <span className="font-medium">{item.label}</span>
            )}
          </button>
        ))}
      </nav>

      {/* User Profile Section */}
      <div className="border-t p-4">
        <div className={`flex items-center space-x-3 p-3 rounded-lg bg-gray-50 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
            <FaUser className="text-purple-600" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{userName}</p>
              <p className="text-xs text-gray-500 truncate">{userType}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`p-2 text-gray-500 hover:text-red-600 transition-colors ${isCollapsed ? '' : 'ml-2'}`}
            title="Logout"
          >
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeftNavBar;