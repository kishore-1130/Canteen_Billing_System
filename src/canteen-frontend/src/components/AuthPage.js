import React, { useState } from 'react';
import axios from 'axios';
import { Utensils, Mail, Lock, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const AuthPage = ({ onLoginSuccess }) => {
  const [step, setStep] = useState('LOGIN');
  const [role, setRole] = useState('STUDENT'); // 'STUDENT' | 'STAFF' | 'ADMIN'
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    loginId: '', // Represents Register Number for Students, or Email for Staff/Admin
    password: '',
    fullName: ''
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (step === 'REGISTER') {
        // Register Flow (Simplified for demonstration)
        const isStaff = role !== 'STUDENT';
        await axios.post('http://localhost:8080/api/users/register', {
          collegeId: formData.loginId,
          password: formData.password,
          fullName: formData.fullName || `${role} User`,
          isStaff: isStaff,
          role: role
        });
        alert("Registration Successful! Please login.");
        setStep('LOGIN');
      } else {
        // Login Flow
        // Hardcoded Admin Bypass
        if (role === 'ADMIN' && formData.loginId === 'admin@gmail.com' && formData.password === 'admin') {
          onLoginSuccess({
            name: 'Admin User',
            email: 'admin@gmail.com',
            collegeId: 'ADMIN',
            role: 'ADMIN'
          });
          return;
        }

        const isStaff = role !== 'STUDENT';
        const res = await axios.post('http://localhost:8080/api/users/login', {
          collegeId: formData.loginId,
          password: formData.password,
          isStaff: isStaff
        });

        // Pass the explicit role to the parent so it knows how to route/render
        onLoginSuccess({ ...res.data, role: role });
      }
    } catch (err) {
      const msg = err.response?.data || "Authentication failed. Server unreachable.";
      setError(typeof msg === 'string' ? msg : "Invalid credentials.");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      if (!formData.loginId || !formData.password) {
        setError("Please enter your ID/Email and a new password.");
        return;
      }
      await axios.put('http://localhost:8080/api/users/reset-password', {
        collegeId: formData.loginId,
        newPassword: formData.password
      });
      alert("Password updated! Please login.");
      setStep('LOGIN');
      setError("");
    } catch (err) {
      setError("Failed to reset password.");
    }
  };

  // Dynamic placeholders based on Role
  const loginLabel = role === 'STUDENT' ? 'Register Number' : 'Email';
  const loginPlaceholder = role === 'STUDENT' ? 'Enter Register Number' : 'name@company.com';
  const Icon = role === 'STUDENT' ? User : Mail;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background Decorators (Optional aesthetics) */}
      <div className="hidden md:flex absolute top-10 left-10 text-gray-300 gap-2 font-bold text-sm items-center">
        <ShieldCheck size={16} /> SECURE ACCESS
      </div>
      <div className="hidden md:flex absolute top-10 right-10 text-gray-300 gap-2 font-bold text-sm items-center">
        <Utensils size={16} /> FAST ORDERING
      </div>

      <div className="bg-white w-full max-w-[420px] rounded-[2rem] shadow-2xl relative overflow-hidden">

        {/* Top Orange Header Block */}
        <div className="h-32 bg-orange-100 flex items-end justify-center pb-6 relative">
          {/* Circular Logo overlap */}
          <div className="absolute -bottom-8 w-16 h-16 bg-[#ff8a00] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40 ring-4 ring-white">
            <Utensils size={28} className="text-white" />
          </div>
        </div>

        <div className="px-8 pt-12 pb-8">

          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-[#1e293b] mb-1 tracking-tight">SmartCanteen</h1>
            <p className="text-sm font-medium text-gray-500">
              {step === 'LOGIN' ? 'Login to your account' : 'Create a new account'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">

            {/* Role Selector */}
            <div className="flex bg-gray-50 p-1 rounded-xl shadow-inner border border-gray-100">
              {['STUDENT', 'STAFF', 'ADMIN'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${role === r
                    ? 'bg-white text-[#ff8a00] shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                    }`}
                >
                  {r.charAt(0) + r.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            {/* Registration Extra Field */}
            {step === 'REGISTER' && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 ml-1">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 rounded-xl font-medium text-[15px] outline-none border border-transparent focus:border-orange-200 focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all text-[#1e293b]"
                  />
                </div>
              </div>
            )}

            {/* Dynamic ID Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 ml-1">{loginLabel}</label>
              <div className="relative">
                <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  name="loginId"
                  type={role === 'STUDENT' ? 'text' : 'email'}
                  required
                  placeholder={loginPlaceholder}
                  value={formData.loginId}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 rounded-xl font-medium text-[15px] outline-none border border-transparent focus:border-orange-200 focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all text-[#1e293b]"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 ml-1">
                {step === 'FORGOT_PASSWORD' ? 'New Password' : 'Password'}
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder={step === 'FORGOT_PASSWORD' ? "Enter new password" : "••••••••"}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-12 py-3.5 bg-gray-50 rounded-xl font-medium text-[15px] outline-none border border-transparent focus:border-orange-200 focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all text-[#1e293b] tracking-widest placeholder:tracking-normal"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Utility Row (Remember Me & Forgot Password) */}
            {step === 'LOGIN' && (
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center group-hover:border-orange-500 transition-colors">
                    <input type="checkbox" className="opacity-0 w-0 h-0" />
                  </div>
                  <span className="text-xs font-medium text-gray-500 group-hover:text-gray-700">Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setStep('FORGOT_PASSWORD');
                    setError("");
                  }}
                  className="text-xs font-bold text-[#ff8a00] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {error && <p className="text-red-500 text-xs font-bold text-center bg-red-50 py-2 rounded-lg">{error}</p>}

            {/* Submit Button */}
            <button
              type="button"
              onClick={step === 'FORGOT_PASSWORD' ? handleForgotPassword : handleAuth}
              className="w-full bg-[#ff8a00] text-white py-3.5 rounded-xl font-black text-[15px] shadow-md shadow-orange-500/30 hover:-translate-y-0.5 hover:bg-orange-600 transition-all mt-4"
            >
              {step === 'LOGIN' ? 'Login' : (step === 'REGISTER' ? 'Register' : 'Reset Password')}
            </button>
          </form>

        </div>

        {/* Footer */}
        <div className="bg-gray-50 py-5 text-center border-t border-gray-100">
          <button
            type="button"
            onClick={() => {
              setStep(step === 'LOGIN' || step === 'FORGOT_PASSWORD' ? 'REGISTER' : 'LOGIN');
              setError("");
            }}
            className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            {step === 'LOGIN' || step === 'FORGOT_PASSWORD' ? "Don't have an account? " : "Already have an account? "}
            <span className="font-black text-[#ff8a00]">{step === 'LOGIN' || step === 'FORGOT_PASSWORD' ? 'Register' : 'Login'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;