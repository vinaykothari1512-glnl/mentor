import React, { useState } from 'react';
import { User, LogIn, UserPlus, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { User as UserType } from '../types';

interface UserAuthProps {
  currentUser: UserType;
  onUserChange: (user: UserType) => void;
}

export function UserAuth({ currentUser, onUserChange }: UserAuthProps) {
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer' as 'mentor' | 'customer'
  });

  const handleAuth = () => {
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      alert('Please fill in all required fields');
      return;
    }

    const user: UserType = {
      id: Date.now().toString(),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      role: formData.role
    };

    onUserChange(user);
    setShowAuth(false);
    setFormData({ name: '', email: '', password: '', role: 'customer' });
  };

  const handleLogout = () => {
    onUserChange({
      id: '1',
      name: 'Guest User',
      email: 'guest@example.com',
      role: 'customer'
    });
  };

  return (
    <>
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <ThemeToggle />
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border">
          <User className="w-5 h-5 text-purple-500" />
          <span className="font-medium text-gray-700">{currentUser.name}</span>
          <span className="text-sm text-gray-500">({currentUser.role})</span>
        </div>
        
        {currentUser.email === 'guest@example.com' ? (
          <button
            onClick={() => setShowAuth(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
          >
            <LogIn className="w-4 h-4" />
            Login / Sign Up
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Logout
          </button>
        )}
      </div>

      {/* Auth Modal */}
      {showAuth && (
        <>
          <div className="fixed inset-0 bg-black dark:bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-md border dark:border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {isLogin ? 'Login' : 'Sign Up'}
                </h2>
                <button
                  onClick={() => setShowAuth(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter your password"
                  />
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as 'mentor' | 'customer' })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="customer">Customer</option>
                      <option value="mentor">Mentor</option>
                    </select>
                  </div>
                )}

                <button
                  onClick={handleAuth}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                >
                  {isLogin ? 'Login' : 'Sign Up'}
                </button>

                <div className="text-center">
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-purple-500 hover:text-purple-600 dark:text-purple-400 dark:hover:text-purple-300 text-sm"
                  >
                    {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}