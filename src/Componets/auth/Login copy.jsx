import React, { useState } from 'react';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaSpinner, FaUniversity, FaShieldAlt } from 'react-icons/fa';
import bankLogo from '../../assets/bank-logo.png'; // Ensure you have a bank logo image in the specified path
const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      console.log('Login attempted with:', formData);
      setIsLoading(false);
      // Add your authentication logic here
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-[#6A2C91] to-purple-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src={bankLogo} alt="Bank Logo" className="w-20 h-20"/>
            {/* <div className="w-16 h-16 bg-gradient-to-r from-[#FFD700] to-amber-400 rounded-full flex items-center justify-center shadow-lg">
              <i className="fas fa-university text-2xl text-purple-900"></i>
            </div> */}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Commercial Bank</h1>
          <p className="text-purple-200">Secure Online Banking</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-user text-purple-600"></i>
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-purple-600"></i>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-purple-600`}></i>
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-purple-600 hover:text-purple-500 font-medium">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-[#6A2C91] text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Signing in...
                </div>
              ) : (
                'Sign In to Banking'
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-start">
              <i className="fas fa-shield-alt text-purple-600 mt-1 mr-3"></i>
              <div>
                <p className="text-sm text-gray-700">
                  <strong>Security Notice:</strong> Your banking session is protected with 256-bit SSL encryption.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Links */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              New to online banking?{' '}
              <a href="/signup" className="font-medium text-purple-600 hover:text-purple-500">
                Enroll now
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <div className="flex justify-center space-x-6 mb-4">
            <div className="flex items-center text-white text-sm">
              <i className="fas fa-lock mr-2"></i>
              <span>256-bit SSL Secured</span>
            </div>
            <div className="flex items-center text-white text-sm">
              <i className="fas fa-shield-alt mr-2"></i>
              <span>FDIC Insured</span>
            </div>
          </div>
          <p className="text-purple-200 text-sm">
            © 2024 Commercial Bank. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;