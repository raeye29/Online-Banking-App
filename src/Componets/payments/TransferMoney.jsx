import React, { useState, useEffect, useContext } from "react";
import {
  FaExchangeAlt,
  FaUser,
  FaMoneyBillWave,
  FaStickyNote,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";

import { DataContext } from "../DataContext";
import swal from "sweetalert";

const TransferMoney = ({ onTransfer, onClose, userAccountNumber }) => {
  const [formData, setFormData] = useState({
    recipientName: "",
    accountNumber: "",
    amount: "",
    note: "",
    transferMethod: "internal",
    bankName: "",
    routingNumber: "",
  });
  const { addTransaction, changebalance, balance } = useContext(DataContext);
  const [step, setStep] = useState(1);

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = "Recipient name is required";
    }

    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = "Account number is required";
    } else if (formData.accountNumber === userAccountNumber) {
      newErrors.accountNumber = "Cannot transfer to your own account";
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Valid amount is required";
    }

    if (formData.transferMethod === "external") {
      if (!formData.bankName.trim()) {
        newErrors.bankName = "Bank name is required";
      }
      if (!formData.routingNumber.trim()) {
        newErrors.routingNumber = "Routing number is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleNext = () => {
    if (validateForm()) {
      // Check for insufficient balance before moving to confirmation
      const amount = parseFloat(formData.amount) || 0;
      if (amount > balance) {
        swal(
          "Insufficient balance",
          `You tried to transfer ${formatCurrency(
            amount
          )} but your available balance is ${formatCurrency(balance)}.`,
          "error"
        );
        return;
      }

      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = () => {
    const transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      amount: parseFloat(formData.amount),
      description: `Transfer to ${formData.recipientName}`,
      type: "transfer",
      recipient: formData.recipientName,
      accountNumber: formData.accountNumber,
      note: formData.note,
      method: formData.transferMethod,
    };

    addTransaction(transaction);
    // Add transaction to context
    changebalance(-parseFloat(formData.amount));
    console.log("Transaction:", transaction);
    console.log("Balance changed by:", -parseFloat(formData.amount));
    if (onTransfer) {
      onTransfer(transaction);
    }

    setStep(3);
  };

  const handleNewTransfer = () => {
    setFormData({
      recipientName: "",
      accountNumber: "",
      amount: "",
      note: "",
      transferMethod: "internal",
      bankName: "",
      routingNumber: "",
    });
    setErrors({});
    setStep(1);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className=" bt-30 bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {step !== 3 && (
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800 p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FaArrowLeft />
            </button>
          )}
          <div className="flex items-center space-x-2">
            <FaExchangeAlt className="text-purple-600 text-xl" />
            <h2 className="text-2xl font-bold text-gray-800">Transfer Money</h2>
          </div>
        </div>

        {/* Step Indicator */}
        {step !== 3 && (
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span
              className={`px-3 py-1 rounded-full ${
                step >= 1 ? "bg-purple-600 text-white" : "bg-gray-200"
              }`}>
              1
            </span>
            <span>→</span>
            <span
              className={`px-3 py-1 rounded-full ${
                step >= 2 ? "bg-purple-600 text-white" : "bg-gray-200"
              }`}>
              2
            </span>
          </div>
        )}
      </div>

      {/* Step 1: Transfer Details */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Transfer Method */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Transfer Method
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  handleInputChange({
                    target: { name: "transferMethod", value: "internal" },
                  })
                }
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  formData.transferMethod === "internal"
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-400"
                }`}>
                <FaUser className="text-purple-600 text-lg mb-2" />
                <h3 className="font-semibold text-gray-800">
                  Internal Transfer
                </h3>
                <p className="text-sm text-gray-600">Same bank accounts</p>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleInputChange({
                    target: { name: "transferMethod", value: "external" },
                  })
                }
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  formData.transferMethod === "external"
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-400"
                }`}>
                <FaExchangeAlt className="text-blue-600 text-lg mb-2" />
                <h3 className="font-semibold text-gray-800">
                  External Transfer
                </h3>
                <p className="text-sm text-gray-600">Other banks</p>
              </button>
            </div>
          </div>

          {/* Recipient Details */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Name
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
                    errors.recipientName ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter recipient's full name"
                />
              </div>
              {errors.recipientName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.recipientName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number
              </label>
              <div className="relative">
                <FaMoneyBillWave className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
                    errors.accountNumber ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter account number"
                />
              </div>
              {errors.accountNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.accountNumber}
                </p>
              )}
            </div>

            {/* External Transfer Fields */}
            {formData.transferMethod === "external" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
                      errors.bankName ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Enter bank name"
                  />
                  {errors.bankName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.bankName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Routing Number
                  </label>
                  <input
                    type="text"
                    name="routingNumber"
                    value={formData.routingNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
                      errors.routingNumber
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter routing number"
                  />
                  {errors.routingNumber && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.routingNumber}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Amount and Note */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600">
                  $
                </span>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
                    errors.amount ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note (Optional)
              </label>
              <div className="relative">
                <FaStickyNote className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="note"
                  value={formData.note}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  placeholder="Add a note"
                />
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold text-lg">
            Continue to Review
          </button>
        </div>
      )}

      {/* Step 2: Confirmation */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-yellow-800">
              <FaShieldAlt className="text-lg" />
              <span className="font-semibold">Security Notice</span>
            </div>
            <p className="text-yellow-700 text-sm mt-1">
              Please review all details carefully. Transactions cannot be
              reversed once processed.
            </p>
          </div>

          {/* Transfer Summary */}
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-gray-800 text-lg">
              Transfer Summary
            </h3>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Recipient:</span>
                <p className="font-semibold text-gray-800">
                  {formData.recipientName}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Account Number:</span>
                <p className="font-semibold text-gray-800">
                  {formData.accountNumber}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Amount:</span>
                <p className="font-semibold text-red-600 text-lg">
                  -{formatCurrency(parseFloat(formData.amount))}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Transfer Method:</span>
                <p className="font-semibold text-gray-800 capitalize">
                  {formData.transferMethod}
                </p>
              </div>
              {formData.note && (
                <div className="col-span-2">
                  <span className="text-gray-600">Note:</span>
                  <p className="font-semibold text-gray-800">{formData.note}</p>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={handleBack}
              className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors font-semibold">
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
              Confirm Transfer
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <div className="text-center space-y-6 py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <FaCheckCircle className="text-green-600 text-3xl" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Transfer Successful!
            </h3>
            <p className="text-gray-600">
              Your transfer to {formData.recipientName} has been processed
              successfully.
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-red-600">
                  -{formatCurrency(parseFloat(formData.amount))}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Recipient:</span>
                <span className="font-semibold">{formData.recipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Reference:</span>
                <span className="font-semibold">
                  TRX{Date.now().toString().slice(-6)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={onClose}
              className="bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors font-semibold">
              Close
            </button>
            <button
              onClick={handleNewTransfer}
              className="bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
              New Transfer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransferMoney;
