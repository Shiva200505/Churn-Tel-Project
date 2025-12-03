'use client';

import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const sessionActive = localStorage.getItem('sessionActive') === 'true';
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (!sessionActive) {
          localStorage.removeItem('user');
          setUser(null);
        } else if (parsed?.role === 'company') {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const match = users.find(u => u.email === parsed.email);
          if (match && match.status === 'approved') {
            setUser(match);
          } else {
            localStorage.removeItem('user');
            setUser(null);
          }
        } else {
          setUser(parsed);
        }
      } catch {
        localStorage.removeItem('user');
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password, isAdminLogin = false) => {
    if (isAdminLogin) {
      if (email === 'admin@example.com' && password === 'admin1234') {
        const adminUser = { email, role: 'admin', name: 'Admin User' };
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
        localStorage.setItem('sessionActive', 'true');
        return { success: true, reason: 'approved', user: adminUser };
      }
      return { success: false, reason: 'invalid' };
    }

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const found = existingUsers.find(u => u.email === email && u.password === password && u.role === 'company');
    if (!found) {
      return { success: false, reason: 'invalid' };
    }
    if (found.status !== 'approved') {
      return { success: false, reason: found.status };
    }
    setUser(found);
    localStorage.setItem('user', JSON.stringify(found));
    localStorage.setItem('sessionActive', 'true');
    return { success: true, reason: 'approved', user: found };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('sessionActive');
  };

  const register = (userData) => {
    // In a real app, this would send registration data to an API
    // For demo purposes, we'll simulate storing in localStorage
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    const userExists = existingUsers.some(u => u.email === userData.email);
    if (userExists) {
      return { success: false, message: 'User already exists' };
    }
    
    // For companies, set initial approval status to pending
    if (userData.role === 'company') {
      userData.status = 'pending';
    }
    
    // Add user to "database"
    existingUsers.push(userData);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // If admin, auto-login
    if (userData.role === 'admin') {
      login(userData);
      return { success: true };
    }
    
    // For companies, don't auto-login until approved
    return { success: true, message: 'Registration successful. Awaiting admin approval.' };
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    isAdmin: user?.role === 'admin',
    isCompany: user?.role === 'company',
    isApproved: user?.status === 'approved'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
