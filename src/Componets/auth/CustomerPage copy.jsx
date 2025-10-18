// CustomerPage.jsx
import React, { useState, useEffect } from 'react';
import { FaUser, FaSignOutAlt, FaCreditCard, FaMoneyBillWave, FaHistory, FaCog, FaMoon, FaSun } from 'react-icons/fa';

const CustomerPage = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Check for saved theme preference or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
    }
  }, []);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleLogout = () => {
    // Redirect back to login page
    window.location.href = '/';
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-400">Commercial Bank</h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors group relative"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? <FaSun className="text-yellow-500" /> : <FaMoon className="text-gray-600" />}
                <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
              
              <div className="flex items-center space-x-2">
                <FaUser className="text-purple-600 dark:text-purple-400" />
                <span className="text-gray-700 dark:text-gray-300">Welcome, Raeye!</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-purple-600 dark:bg-purple-700 text-white px-4 py-2 rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Total Balance</h3>
              <FaMoneyBillWave className="text-green-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">$45,678.90</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Available Balance</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Accounts</h3>
              <FaCreditCard className="text-blue-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">3</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Active Accounts</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Recent Transactions</h3>
              <FaHistory className="text-orange-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">12</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">This Month</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 p-4 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
              <FaMoneyBillWave className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Transfer Money</span>
            </button>
            <button className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-4 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
              <FaCreditCard className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Pay Bills</span>
            </button>
            <button className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 p-4 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
              <FaHistory className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Transaction History</span>
            </button>
            <button className="bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <FaCog className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {[
              { id: 1, description: 'Grocery Store', amount: '-$125.50', date: '2024-01-15', type: 'debit' },
              { id: 2, description: 'Salary Deposit', amount: '+$3,500.00', date: '2024-01-10', type: 'credit' },
              { id: 3, description: 'Online Shopping', amount: '-$89.99', date: '2024-01-08', type: 'debit' },
              { id: 4, description: 'Transfer from John', amount: '+$200.00', date: '2024-01-05', type: 'credit' },
            ].map(transaction => (
              <div key={transaction.id} className="flex justify-between items-center py-3 border-b dark:border-gray-700 last:border-b-0">
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">{transaction.description}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.date}</p>
                </div>
                <p className={`font-semibold ${
                  transaction.type === 'credit' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerPage;