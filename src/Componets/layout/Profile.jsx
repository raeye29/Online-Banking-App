import React, { useState, useRef } from "react";
import { 
  FaUser, 
  FaEdit, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaIdCard, 
  FaCalendarAlt,
  FaCamera,
  FaTimes,
  FaSave,
  FaLock,
  FaShieldAlt
} from "react-icons/fa";

const ProfilePage = ({ 
  user = {
    name: "Raeye",
    email: "raeye@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, City, State 12345",
    accountNumber: "****1234",
    memberSince: "January 2023",
    accountType: "Premium Savings",
    profilePicture: null
  },
  onClose,
  onUpdateProfile
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  const [profileImage, setProfileImage] = useState(user.profilePicture);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSave = () => {
    const updatedData = {
      ...formData,
      profilePicture: profileImage
    };
    
    if (onUpdateProfile) {
      onUpdateProfile(updatedData);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setProfileImage(user.profilePicture);
    setIsEditing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-6 rounded-t-xl">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
              {/* Profile Picture with Edit Overlay */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-purple-400 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaUser className="text-3xl text-white" />
                  )}
                </div>
                
                {isEditing && (
                  <div className="absolute -bottom-1 -right-1 flex space-x-1">
                    <button
                      onClick={triggerFileInput}
                      className="bg-blue-500 text-white p-2 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
                    >
                      <FaCamera className="text-xs" />
                    </button>
                    {profileImage && (
                      <button
                        onClick={handleRemoveImage}
                        className="bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors"
                      >
                        <FaTimes className="text-xs" />
                      </button>
                    )}
                  </div>
                )}
                
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
              
              <div>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-purple-200 flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  {user.accountType}
                </p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="text-white hover:text-purple-200 text-2xl font-bold transition-colors p-2 hover:bg-white hover:bg-opacity-10 rounded-full"
            >
              ×
            </button>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Profile Information</h3>
            
            <div className="flex space-x-3">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-md"
                >
                  <FaEdit className="text-sm" />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <div className="flex space-x-3">
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-md"
                  >
                    <FaSave className="text-sm" />
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    <FaTimes className="text-sm" />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Profile Information Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Information */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FaUser className="text-purple-600 mr-2" />
                  Personal Information
                </h3>
                
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="text-gray-800 text-lg font-medium">{user.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="text-gray-800 text-lg">{user.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <p className="text-gray-800 text-lg">{user.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FaIdCard className="text-purple-600 mr-2" />
                  Account Information
                </h3>

                <div className="space-y-4">
                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Address
                    </label>
                    {isEditing ? (
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all resize-none"
                        placeholder="Enter your address"
                      />
                    ) : (
                      <p className="text-gray-800 text-lg leading-relaxed">{user.address}</p>
                    )}
                  </div>

                  {/* Account Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Account Number
                    </label>
                    <p className="text-gray-800 text-lg font-mono">{user.accountNumber}</p>
                  </div>

                  {/* Member Since */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Member Since
                    </label>
                    <p className="text-gray-800 text-lg">{user.memberSince}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <FaShieldAlt className="text-purple-600 mr-2" />
              Security & Privacy
            </h3>
            
            <div className="space-y-4">
              <button className="w-full text-left p-4 bg-white border border-gray-200 rounded-xl hover:border-purple-600 hover:shadow-md transition-all duration-200">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <FaLock className="text-purple-600 text-lg" />
                    <div>
                      <span className="text-gray-800 font-medium block">Change Password</span>
                      <span className="text-gray-600 text-sm">Update your password regularly</span>
                    </div>
                  </div>
                  <span className="text-purple-600 font-semibold px-3 py-1 bg-purple-50 rounded-lg">Update</span>
                </div>
              </button>
              
              <button className="w-full text-left p-4 bg-white border border-gray-200 rounded-xl hover:border-purple-600 hover:shadow-md transition-all duration-200">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <FaShieldAlt className="text-green-600 text-lg" />
                    <div>
                      <span className="text-gray-800 font-medium block">Two-Factor Authentication</span>
                      <span className="text-gray-600 text-sm">Extra layer of security for your account</span>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold px-3 py-1 bg-green-50 rounded-lg">Enabled</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;