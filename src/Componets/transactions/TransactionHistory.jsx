import { useState } from 'react';
import { Search, Filter, Download } from 'react-icons/fa';

const TransactionHistory = () => {
  const [transactions] = useState([
    {
      id: 1,
      date: '2024-01-15',
      description: 'Salary Deposit',
      amount: 5000.00,
      type: 'credit',
      category: 'income',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-14',
      description: 'Grocery Store',
      amount: -150.75,
      type: 'debit',
      category: 'shopping',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-13',
      description: 'Electricity Bill',
      amount: -89.50,
      type: 'debit',
      category: 'utilities',
      status: 'completed'
    }
  ]);

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all'
  });

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesCategory = filters.category === 'all' || transaction.category === filters.category;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Transaction History</h2>
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary">
          <Download size={16} className="mr-2" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
        </div>
        
        <select
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          value={filters.type}
          onChange={(e) => setFilters({...filters, type: e.target.value})}
        >
          <option value="all">All Types</option>
          <option value="credit">Income</option>
          <option value="debit">Expense</option>
        </select>

        <select
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          value={filters.category}
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          <option value="all">All Categories</option>
          <option value="income">Income</option>
          <option value="shopping">Shopping</option>
          <option value="utilities">Utilities</option>
        </select>

        <button className="flex items-center justify-center px-4 py-2 border rounded-lg hover:bg-gray-50">
          <Filter size={16} className="mr-2" />
          More Filters
        </button>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.map(transaction => (
          <div key={transaction.id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-4 ${
                transaction.type === 'credit' ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <div>
                <p className="font-medium text-gray-800">{transaction.description}</p>
                <p className="text-sm text-gray-600">{transaction.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-semibold ${
                transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
              }`}>
                {transaction.type === 'credit' ? '+' : '-'}${Math.abs(transaction.amount).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 capitalize">{transaction.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionHistory;