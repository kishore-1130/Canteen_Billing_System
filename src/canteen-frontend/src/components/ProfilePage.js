import React, { useState } from 'react';
import { User, Camera, ArrowLeft, LogOut, Edit } from 'lucide-react';

const ProfilePage = ({ user, onBack, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || 'Kishore V',
    email: user?.email || 'kishore@university.edu',
    phone: user?.phone || '+1 (555) 012-3456',
    language: 'English (US)',
    photo: null
  });

  // Determine the ID to display
  const displayId = user?.role === 'STAFF'
    ? (user?.collegeId || `S-${Math.floor(1000 + Math.random() * 9000)}`)
    : (user?.collegeId || 'Not Set');

  const handleSave = () => {
    setIsEditing(false);
    // In production, you would call axios.put('http://localhost:8080/api/users/update', profile)
    alert("Profile Updated Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8 w-full max-w-6xl mx-auto pb-24">

      {/* Top Navigation & Title */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#0f172a] mb-1">My Profile</h1>
          <p className="text-gray-500 font-medium">Manage your account and settings</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-500 font-bold hover:text-[#0f172a] transition-colors">
            <ArrowLeft size={18} /> Back to Dashboard
          </button>
          <button onClick={onLogout} className="flex items-center gap-2 text-red-500 font-bold hover:bg-red-50 px-4 py-2 rounded-xl transition-all">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="space-y-6">

        {/* Card 1: Profile Overview */}
        <div className="bg-white rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-8">

          {/* Avatar Area */}
          <div className="relative flex-shrink-0">
            {/* Outer ring */}
            <div className="w-[120px] h-[120px] rounded-full border-4 border-orange-100 flex items-center justify-center p-1">
              {/* Inner image container */}
              <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden flex items-center justify-center">
                {profile.photo ? (
                  <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={48} className="text-gray-300" />
                )}
              </div>
            </div>

            {/* Camera Button */}
            <label className="absolute bottom-0 right-0 bg-[#ff8a00] w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-orange-600 transition-colors shadow-sm ring-4 ring-white">
              <Camera size={14} />
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>

          {/* User Details */}
          <div className="flex flex-col text-center md:text-left pt-2">
            <p className="text-[#ff8a00] font-bold text-xs uppercase tracking-wider mb-1">ID: {displayId}</p>
            <h2 className="text-2xl font-black text-[#1e293b] mb-1">{profile.name}</h2>
            <p className="text-[#64748b] font-medium mb-4">{profile.email}</p>

            {/* Badges/Pills */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[11px] font-bold uppercase tracking-wide rounded-full border border-indigo-100">
                {user?.role || 'STUDENT'}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Personal Information */}
        <div className="bg-white rounded-3xl p-8 shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-gray-100">

          <div className="flex items-center gap-2 mb-8 text-[#1e293b]">
            <Edit size={20} className="text-[#ff8a00]" />
            <h3 className="text-lg font-black">Personal Information</h3>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-10">

            {/* Left Column */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#475569]">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className={`w-full px-4 py-3.5 rounded-xl font-medium text-[15px] transition-all outline-none ${isEditing ? 'bg-white border-2 border-orange-200 text-[#1e293b] focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50' : 'bg-slate-50 border border-transparent text-[#64748b] cursor-not-allowed'
                    }`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#475569]">Phone Number</label>
                <input
                  type="text"
                  value={profile.phone}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className={`w-full px-4 py-3.5 rounded-xl font-medium text-[15px] transition-all outline-none ${isEditing ? 'bg-white border-2 border-orange-200 text-[#1e293b] focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50' : 'bg-slate-50 border border-transparent text-[#64748b] cursor-not-allowed'
                    }`}
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#475569]">Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className={`w-full px-4 py-3.5 rounded-xl font-medium text-[15px] transition-all outline-none ${isEditing ? 'bg-white border-2 border-orange-200 text-[#1e293b] focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50' : 'bg-slate-50 border border-transparent text-[#64748b] cursor-not-allowed'
                    }`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#475569]">Language</label>
                {/* Simulated Dropdown */}
                <select
                  value={profile.language}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                  className={`w-full px-4 py-3.5 rounded-xl font-medium text-[15px] transition-all outline-none appearance-none ${isEditing ? 'bg-white border-2 border-orange-200 text-[#1e293b] focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50 cursor-pointer' : 'bg-slate-50 border border-transparent text-[#64748b] cursor-not-allowed'
                    }`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '1em'
                  }}
                >
                  <option value="English (US)">English (US)</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            {isEditing && (
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-[#ff8a00] text-white rounded-xl font-bold hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-md shadow-orange-200"
              >
                Save Changes
              </button>
            )}
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`px-6 py-3 rounded-xl font-bold transition-all border-2 ${isEditing
                  ? 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                  : 'bg-white text-[#1e293b] border-gray-200 hover:border-gray-300'
                }`}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProfilePage;