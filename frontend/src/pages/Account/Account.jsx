import React, { useState, useEffect } from 'react';
import { FaUser, FaBox, FaHeart, FaMapMarkerAlt, FaSignOutAlt, FaUserEdit, FaTimes, FaLock, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Account = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  
  // Modals state
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);
  
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (user) {
      setProfileForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || ''
      });
    }
  }, [user]);

  const handleEditProfile = (e) => {
    e.preventDefault();
    // Simulate API call
    toast.success("Profile updated successfully!");
    setShowEditProfile(false);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    // Simulate API call
    toast.success("Password changed successfully!");
    setShowChangePassword(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your account</h2>
        <button 
          onClick={() => navigate('/login')}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
        >
          Go to Login
        </button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: <FaUser /> },
    { id: 'orders', name: 'My Orders', icon: <FaBox /> },
    { id: 'wishlist', name: 'Wishlist', icon: <FaHeart /> },
    { id: 'addresses', name: 'Addresses', icon: <FaMapMarkerAlt /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-sm p-6 overflow-hidden">
              <div className="flex flex-col items-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                  {user.firstName?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{user.firstName} {user.lastName}</h2>
                <p className="text-gray-500 text-sm">{user.email}</p>
                <span className="mt-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase">
                  {user.role} Account
                </span>
              </div>

              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.icon}
                    <span className="font-semibold">{tab.name}</span>
                  </button>
                ))}
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all mt-4"
                >
                  <FaSignOutAlt />
                  <span className="font-semibold">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm p-8 min-h-[500px]">
              {activeTab === 'profile' && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                    <button 
                      onClick={() => setShowEditProfile(true)}
                      className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
                    >
                      <FaUserEdit /> Edit Profile
                    </button>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">First Name</label>
                      <p className="text-lg text-gray-900 border-b border-gray-100 pb-2">{user.firstName}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Last Name</label>
                      <p className="text-lg text-gray-900 border-b border-gray-100 pb-2">{user.lastName}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email Address</label>
                      <p className="text-lg text-gray-900 border-b border-gray-100 pb-2">{user.email}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Role</label>
                      <p className="text-lg text-gray-900 border-b border-gray-100 pb-2 capitalize">{user.role}</p>
                    </div>
                  </div>

                  <div className="mt-12 bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-2">Security</h3>
                    <p className="text-sm text-gray-600 mb-4">You should regularly update your password to keep your account secure.</p>
                    <button 
                      onClick={() => setShowChangePassword(true)}
                      className="bg-white border border-gray-200 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="text-center py-20 animate-fade-in">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaBox className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders found</h2>
                  <p className="text-gray-500 mb-8">You haven't placed any orders yet.</p>
                  <button 
                    onClick={() => navigate('/shop')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div className="text-center py-20 animate-fade-in">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaHeart className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
                  <p className="text-gray-500 mb-8">Save items you love to find them later.</p>
                  <button 
                    onClick={() => navigate('/shop')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                  >
                    Explore Products
                  </button>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Shipping Addresses</h2>
                    <button 
                      onClick={() => setShowAddAddress(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
                    >
                      + Add Address
                    </button>
                  </div>
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl py-12 flex flex-col items-center justify-center text-gray-400">
                    <FaMapMarkerAlt className="text-3xl mb-2" />
                    <p>No shipping addresses saved yet.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Edit Profile</h3>
              <button onClick={() => setShowEditProfile(false)}><FaTimes /></button>
            </div>
            <form onSubmit={handleEditProfile} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">First Name</label>
                <input 
                  type="text" 
                  value={profileForm.firstName}
                  onChange={(e) => setProfileForm({...profileForm, firstName: e.target.value})}
                  className="w-full p-3 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Last Name</label>
                <input 
                  type="text" 
                  value={profileForm.lastName}
                  onChange={(e) => setProfileForm({...profileForm, lastName: e.target.value})}
                  className="w-full p-3 border rounded-xl"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Change Password</h3>
              <button onClick={() => setShowChangePassword(false)}><FaTimes /></button>
            </div>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="relative">
                <FaLock className="absolute left-3 top-10 text-gray-400" />
                <label className="block text-sm font-bold mb-1">Current Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                  className="w-full p-3 pl-10 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">New Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="w-full p-3 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Confirm New Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="w-full p-3 border rounded-xl"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Update Password</button>
            </form>
          </div>
        </div>
      )}

      {/* Add Address Modal */}
      {showAddAddress && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Add New Address</h3>
              <button onClick={() => setShowAddAddress(false)}><FaTimes /></button>
            </div>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Address added!"); setShowAddAddress(false); }}>
              <div>
                <label className="block text-sm font-bold mb-1">Address Line</label>
                <input type="text" placeholder="House No, Street" className="w-full p-3 border rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">City</label>
                <input type="text" placeholder="Nairobi" className="w-full p-3 border rounded-xl" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Save Address</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;