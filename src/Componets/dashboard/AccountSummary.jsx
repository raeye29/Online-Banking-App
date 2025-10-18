import { useState } from 'react';
import { Eye, EyeOff, CreditCard, TrendingUp, DollarSign } from 'react-icons/fa';

const AccountSummary = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [accounts] = useState([
    {
      id: 1,
      name: 'Savings Account',
      number: '**** 1234',
      balance: 12500.75,
      type: 'savings'
    },
    {
      id: 2,
      name: 'Current Account',
      number: '**** 5678',
      balance: 8500.25,
      type: 'current'
    }
  ]);

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Account Summary</h2>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className="flex items-center text-gray-600 hover:text-gray-800"
        >
          {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
          <span className="ml-2 text-sm">
            {showBalance ? 'Hide Balance' : 'Show Balance'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center">
            <DollarSign className="text-blue-600 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Total Balance</p>
              <p className="text-2xl font-bold text-gray-800">
                {showBalance ? `$${totalBalance.toLocaleString()}` : '•••••'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center">
            <TrendingUp className="text-green-600 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Monthly Income</p>
              <p className="text-2xl font-bold text-gray-800">
                {showBalance ? '$5,250.00' : '•••••'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center">
            <CreditCard className="text-purple-600 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Accounts</p>
              <p className="text-2xl font-bold text-gray-800">{accounts.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Your Accounts</h3>
        {accounts.map(account => (
          <div key={account.id} className="flex justify-between items-center p-4 border rounded-lg">
            <div>
              <h4 className="font-medium text-gray-800">{account.name}</h4>
              <p className="text-sm text-gray-600">{account.number}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-800">
                {showBalance ? `$${account.balance.toLocaleString()}` : '•••••'}
              </p>
              <p className="text-sm text-gray-600 capitalize">{account.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountSummary;