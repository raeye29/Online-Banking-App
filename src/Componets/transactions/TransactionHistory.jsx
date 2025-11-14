import React, { useState, useEffect, useContext } from "react";
import {
  FaSearch,
  FaFilter,
  FaArrowDown,
  FaArrowUp,
  FaReceipt,
  FaExchangeAlt,
  FaMoneyBillWave,
} from "react-icons/fa";
import { DataContext } from "../DataContext";
const Transactions = ({ onTransactionClick }) => {
  const { transactions } = useContext(DataContext);
  const [filteredTransactions, setFilteredTransactions] =
    useState(transactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    type: "all",
    dateFrom: "",
    dateTo: "",
    amountMin: "",
    amountMax: "",
  });
  const [sortConfig, setSortConfig] = useState({
    key: "date",
    direction: "desc",
  });

  // Update filtered transactions when transactions prop changes
  useEffect(() => {
    setFilteredTransactions(transactions);
  }, [transactions]);

  // Apply filters and search
  useEffect(() => {
    let result = [...transactions];

    // Apply search
    if (searchTerm) {
      result = result.filter(
        (transaction) =>
          transaction.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          transaction.amount.toString().includes(searchTerm) ||
          transaction.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filters.type !== "all") {
      result = result.filter(
        (transaction) => transaction.type === filters.type
      );
    }

    // Apply date filter
    if (filters.dateFrom) {
      result = result.filter(
        (transaction) =>
          new Date(transaction.date) >= new Date(filters.dateFrom)
      );
    }
    if (filters.dateTo) {
      result = result.filter(
        (transaction) => new Date(transaction.date) <= new Date(filters.dateTo)
      );
    }

    // Apply amount filter
    if (filters.amountMin) {
      result = result.filter(
        (transaction) =>
          Math.abs(transaction.amount) >= parseFloat(filters.amountMin)
      );
    }
    if (filters.amountMax) {
      result = result.filter(
        (transaction) =>
          Math.abs(transaction.amount) <= parseFloat(filters.amountMax)
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredTransactions(result);
  }, [transactions, searchTerm, filters, sortConfig]);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === "asc"
          ? "desc"
          : "asc",
    });
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      type: "all",
      dateFrom: "",
      dateTo: "",
      amountMin: "",
      amountMax: "",
    });
    setSearchTerm("");
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case "transfer":
        return <FaExchangeAlt className="text-blue-600" />;
      case "deposit":
        return <FaArrowDown className="text-green-600" />;
      case "withdrawal":
        return <FaArrowUp className="text-red-600" />;
      default:
        return <FaReceipt className="text-gray-600" />;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Math.abs(amount));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Transactions</h2>
        <div className="text-sm text-gray-600">
          {filteredTransactions.length} of {transactions.length} transactions
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="mb-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Type Filter */}
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600">
            <option value="all">All Types</option>
            <option value="transfer">Transfer</option>
            <option value="deposit">Deposit</option>
            <option value="withdrawal">Withdrawal</option>
          </select>

          {/* Date From */}
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            placeholder="From Date"
          />

          {/* Date To */}
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => handleFilterChange("dateTo", e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            placeholder="To Date"
          />

          {/* Amount Min */}
          <input
            type="number"
            value={filters.amountMin}
            onChange={(e) => handleFilterChange("amountMin", e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            placeholder="Min Amount"
            min="0"
          />

          {/* Amount Max */}
          <input
            type="number"
            value={filters.amountMax}
            onChange={(e) => handleFilterChange("amountMax", e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            placeholder="Max Amount"
            min="0"
          />
        </div>

        {/* Clear Filters */}
        <div className="flex justify-end">
          <button
            onClick={clearFilters}
            className="text-sm text-purple-600 hover:text-purple-800 font-medium">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <FaReceipt className="text-4xl mx-auto mb-4 text-gray-300" />
            <p>No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              onClick={() =>
                onTransactionClick && onTransactionClick(transaction)
              }
              className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                onTransactionClick ? "hover:border-purple-600" : ""
              } ${
                transaction.amount < 0
                  ? "border-red-100 bg-red-50"
                  : "border-gray-200"
              }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {transaction.description}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {formatDate(transaction.date)} •{" "}
                      {transaction.type.charAt(0).toUpperCase() +
                        transaction.type.slice(1)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold text-lg ${
                      transaction.type="transfer" ? "text-red-600" : "text-green-600"
                    }`}>
                    {transaction.type="transfer" ? "-" : "+"}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Balance: {formatCurrency(transaction.balance)}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sorting Options */}
      <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center space-x-4">
          <span>Sort by:</span>
          <button
            onClick={() => handleSort("date")}
            className="flex items-center space-x-1 hover:text-purple-600">
            <span>Date</span>
            {sortConfig.key === "date" &&
              (sortConfig.direction === "asc" ? (
                <FaArrowUp />
              ) : (
                <FaArrowDown />
              ))}
          </button>
          <button
            onClick={() => handleSort("amount")}
            className="flex items-center space-x-1 hover:text-purple-600">
            <span>Amount</span>
            {sortConfig.key === "amount" &&
              (sortConfig.direction === "asc" ? (
                <FaArrowUp />
              ) : (
                <FaArrowDown />
              ))}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
