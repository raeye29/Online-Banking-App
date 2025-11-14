import React, { useContext, useState } from "react";
import {
  FaUser,
  FaSignOutAlt,
  FaCreditCard,
  FaMoneyBillWave,
  FaHistory,
  FaCog,
  FaCalendarAlt,
  FaTag,
  FaStickyNote,
  FaTimes,
  FaArrowUp,
  FaArrowDown,
  FaEye
} from "react-icons/fa";
import { DataContext } from "../DataContext";

const CustomerPage = () => {
  const { balance, transactions } = useContext(DataContext);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const handleLogout = () => {
    window.location.href = "/";
  };

  const openModal = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const closeModal = () => {
    setSelectedTransaction(null);
  };

  // Calculate recent transactions count for this month
  const recentTransactionsCount = transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    return transactionDate.getMonth() === currentMonth && 
           transactionDate.getFullYear() === currentYear;
  }).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Total Balance</h3>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FaMoneyBillWave className="text-green-600 text-xl" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-4">${balance.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-2">Available Balance</p>
            <div className="mt-4 flex items-center text-green-600">
              <FaArrowUp className="text-sm mr-1" />
              <span className="text-sm font-medium">+2.5% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Accounts</h3>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FaCreditCard className="text-blue-600 text-xl" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-4">3</p>
            <p className="text-sm text-gray-500 mt-2">Active Accounts</p>
            <div className="mt-4 flex items-center text-blue-600">
              <span className="text-sm font-medium">Checking, Savings, Investment</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-700">Recent Transactions</h3>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <FaHistory className="text-orange-600 text-xl" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-4">{recentTransactionsCount}</p>
            <p className="text-sm text-gray-500 mt-2">This Month</p>
            <div className="mt-4 flex items-center text-orange-600">
              <FaArrowDown className="text-sm mr-1" />
              <span className="text-sm font-medium">-5 from last month</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-gradient-to-br from-purple-50 to-purple-100 text-purple-700 p-6 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 transform hover:-translate-y-1 border border-purple-200">
              <FaMoneyBillWave className="text-2xl mb-3 mx-auto" />
              <span className="font-semibold">Transfer Money</span>
            </button>
            <button className="bg-gradient-to-br from-blue-50 to-blue-100 text-blue-700 p-6 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 transform hover:-translate-y-1 border border-blue-200">
              <FaCreditCard className="text-2xl mb-3 mx-auto" />
              <span className="font-semibold">Pay Bills</span>
            </button>
            <button className="bg-gradient-to-br from-green-50 to-green-100 text-green-700 p-6 rounded-xl hover:from-green-100 hover:to-green-200 transition-all duration-300 transform hover:-translate-y-1 border border-green-200">
              <FaHistory className="text-2xl mb-3 mx-auto" />
              <span className="font-semibold">Transaction History</span>
            </button>
            <button className="bg-gradient-to-br from-gray-50 to-gray-100 text-gray-700 p-6 rounded-xl hover:from-gray-100 hover:to-gray-200 transition-all duration-300 transform hover:-translate-y-1 border border-gray-200">
              <FaCog className="text-2xl mb-3 mx-auto" />
              <span className="font-semibold">Settings</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Transactions</h2>
            <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-2">
              <FaHistory className="text-sm" />
              <span>View All</span>
            </button>
          </div>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex justify-between items-center p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition-all duration-200 cursor-pointer group"
                onClick={() => openModal(transaction)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    transaction.type === "credit" ? "bg-green-100" : "bg-red-100"
                  }`}>
                    {transaction.type === "credit" ? (
                      <FaArrowDown className="text-green-600" />
                    ) : (
                      <FaArrowUp className="text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 group-hover:text-purple-700">
                      {transaction.description}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center space-x-2 mt-1">
                      <FaCalendarAlt className="text-xs" />
                      <span>{new Date(transaction.date).toLocaleDateString()}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <p className={`font-bold text-lg ${
                    transaction.type === "credit" ? "text-green-600" : "text-red-600"
                  }`}>
                    {transaction.type === "credit" ? "+" : "-"}${transaction.amount}
                  </p>
                  <button className="opacity-0 group-hover:opacity-100 bg-white border border-purple-200 text-purple-600 p-2 rounded-lg hover:bg-purple-50 transition-all duration-200">
                    <FaEye className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Modal for Transaction Details */}
        {selectedTransaction && (
          <Modal transaction={selectedTransaction} onClose={closeModal} />
        )}
      </main>
    </div>
  );
};

const Modal = ({ transaction, onClose }) => {
  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'credit':
        return 'from-green-500 to-green-600';
      case 'debit':
        return 'from-red-500 to-red-600';
      case 'transfer':
        return 'from-blue-500 to-blue-600';
      default:
        return 'from-purple-500 to-purple-600';
    }
  };

  const getTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'credit':
        return '💰';
      case 'debit':
        return '💸';
      case 'transfer':
        return '🔄';
      default:
        return '📊';
    }
  };

  const formatAmount = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Math.abs(amount));
    
    return type?.toLowerCase() === 'credit' ? `+$${formatted}` : `-$${formatted}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className={`bg-gradient-to-r ${getTypeColor(transaction.type)} text-white p-6 rounded-t-2xl`}>
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-2xl">
                {getTypeIcon(transaction.type)}
              </div>
              <div>
                <h2 className="text-2xl font-bold truncate max-w-[200px]">
                  {transaction.description}
                </h2>
                <p className="text-white text-opacity-90 flex items-center mt-1">
                  <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                  {transaction.type?.charAt(0).toUpperCase() + transaction.type?.slice(1) || 'Transaction'}
                </p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="text-white hover:text-white text-2xl font-bold transition-colors p-2 hover:bg-white hover:bg-opacity-10 rounded-full"
            >
              ×
            </button>
          </div>
        </div>

        {/* Transaction Content */}
        <div className="p-6">
          {/* Amount Display */}
          <div className="text-center mb-8">
            <div className={`text-4xl font-bold ${
              transaction.type?.toLowerCase() === 'credit' ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatAmount(transaction.amount, transaction.type)}
            </div>
            <p className="text-gray-500 mt-2">Transaction Amount</p>
          </div>

          {/* Transaction Details Grid */}
          <div className="space-y-6">
            {/* Date */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <FaCalendarAlt className="text-blue-600" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-gray-600">Date</span>
                  <span className="block text-gray-800 font-medium">
                    {new Date(transaction.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-500">
                  {new Date(transaction.date).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>

            {/* Type */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <FaTag className="text-purple-600" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-gray-600">Type</span>
                  <span className="block text-gray-800 font-medium capitalize">
                    {transaction.type || 'Not specified'}
                  </span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                transaction.type?.toLowerCase() === 'credit' 
                  ? 'bg-green-100 text-green-800'
                  : transaction.type?.toLowerCase() === 'debit'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {transaction.type?.toUpperCase() || 'N/A'}
              </span>
            </div>

            {/* Note */}
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <FaStickyNote className="text-yellow-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-gray-600 mb-2">Notes</span>
                  <p className="text-gray-800 leading-relaxed">
                    {transaction.note || 'No additional notes provided for this transaction.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-8 pt-6 border-t border-gray-200">
           
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPage;