import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import banklog from "../../assets/bank-logo.png";
import ProfilePage from "./Profile";// Adjust the import path as needed

const TopNavBar = ({
  userName = "Raeye",
  bankName = "Commercial Bank",
  onLogout,
}) => {
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      window.location.href = "/";
    }
  };

  const handleUpdateProfile = (updatedUserData) => {
    // Handle profile updates here
    console.log("Updated user data:", updatedUserData);
    // You can make an API call here to update the user profile
  };

  return (
    <>
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Left side - Bank Logo/Name */}
            <div className="flex items-center">
              <img
                src={banklog}
                alt="Bank Logo"
                className="w-15 h-10 object-contain"
              />
              <h1 className="text-2xl font-bold text-purple-600 ml-3">{bankName}</h1>
            </div>

            {/* Right side - User info and Profile button */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-gray-700 hidden sm:block">Welcome, {userName}!</span>
              </div>
              <button
                onClick={() => setShowProfile(true)}
                className="focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-opacity-50 rounded-full"
              >
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors">
                  <FaUser className="text-purple-600" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Page Modal */}
      {showProfile && (
        <ProfilePage
          onClose={() => setShowProfile(false)}
          onUpdateProfile={handleUpdateProfile}
        />
      )}
    </>
  );
};

export default TopNavBar;