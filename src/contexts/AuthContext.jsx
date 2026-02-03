import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simple authentication - in production, this would call an API
    // For now, accept any email/password and create a new user
    if (email && password) {
      // Check if user already exists in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('allUsers') || '{}');
      let userData = existingUsers[email];

      if (!userData) {
        // New user - create basic profile
        userData = {
          id: Date.now(),
          email: email,
          points: 0,
          certificates: [],
          createdAt: new Date().toISOString()
        };
        existingUsers[email] = userData;
        localStorage.setItem('allUsers', JSON.stringify(existingUsers));
      }

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, message: 'Please enter email and password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    // Also update in allUsers
    const existingUsers = JSON.parse(localStorage.getItem('allUsers') || '{}');
    if (existingUsers[updatedUser.email]) {
      existingUsers[updatedUser.email] = updatedUser;
      localStorage.setItem('allUsers', JSON.stringify(existingUsers));
    }
  };

  const updateProfile = (profileData) => {
    // Update user with profile information (name, course, branch, year)
    updateUser({
      ...profileData,
      profileComplete: true
    });
  };

  const value = {
    user,
    login,
    logout,
    updateUser,
    updateProfile,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
