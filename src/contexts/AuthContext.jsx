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
    // Demo users for different roles
    const demoUsers = [
      {
        id: 1,
        email: 'trainee@lab.com',
        password: 'trainee123',
        role: 'trainee',
        name: 'John Doe',
        points: 850,
        certificates: []
      },
      {
        id: 2,
        email: 'trainer@lab.com',
        password: 'trainer123',
        role: 'trainer',
        name: 'Dr. Sarah Smith',
        department: 'Mechanical Engineering'
      },
      {
        id: 3,
        email: 'tech@lab.com',
        password: 'tech123',
        role: 'technician',
        name: 'Mike Johnson',
        department: 'Lab Operations'
      },
      {
        id: 4,
        email: 'admin@lab.com',
        password: 'admin123',
        role: 'admin',
        name: 'Admin User',
        department: 'Administration'
      }
    ];

    const foundUser = demoUsers.find(
      u => u.email === email && u.password === password
    );

    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }

    return { success: false, message: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    login,
    logout,
    updateUser,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
