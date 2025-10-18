// CustomerPage.jsx
import React from 'react';
import { FaUser, FaSignOutAlt, FaCreditCard, FaMoneyBillWave, FaHistory, FaCog } from 'react-icons/fa';

const CustomerPage = () => {
  const handleLogout = () => {
    // Redirect back to login page
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
    

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Total Balance</h3>
              <FaMoneyBillWave className="text-green-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-2">$45,678.90</p>
            <p className="text-sm text-gray-500 mt-1">Available Balance</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Accounts</h3>
              <FaCreditCard className="text-blue-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-2">3</p>
            <p className="text-sm text-gray-500 mt-1">Active Accounts</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Recent Transactions</h3>
              <FaHistory className="text-orange-500 text-xl" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
            <p className="text-sm text-gray-500 mt-1">This Month</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-purple-50 text-purple-700 p-4 rounded-lg hover:bg-purple-100 transition-colors">
              <FaMoneyBillWave className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Transfer Money</span>
            </button>
            <button className="bg-blue-50 text-blue-700 p-4 rounded-lg hover:bg-blue-100 transition-colors">
              <FaCreditCard className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Pay Bills</span>
            </button>
            <button className="bg-green-50 text-green-700 p-4 rounded-lg hover:bg-green-100 transition-colors">
              <FaHistory className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Transaction History</span>
            </button>
            <button className="bg-gray-50 text-gray-700 p-4 rounded-lg hover:bg-gray-100 transition-colors">
              <FaCog className="text-2xl mb-2 mx-auto" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {[
              { id: 1, description: 'Grocery Store', amount: '-$125.50', date: '2024-01-15', type: 'debit' },
              { id: 2, description: 'Salary Deposit', amount: '+$3,500.00', date: '2024-01-10', type: 'credit' },
              { id: 3, description: 'Online Shopping', amount: '-$89.99', date: '2024-01-08', type: 'debit' },
              { id: 4, description: 'Transfer from John', amount: '+$200.00', date: '2024-01-05', type: 'credit' },
            ].map(transaction => (
              <div key={transaction.id} className="flex justify-between items-center py-3 border-b last:border-b-0">
                <div>
                  <p className="font-medium text-gray-800">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
                <p className={`font-semibold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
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