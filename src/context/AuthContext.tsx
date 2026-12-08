import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/mockUsers';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => Promise<boolean>;
  register: (userData: Partial<User> & { password?: string }) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole | 'guest') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to Customer (Dawit Haile) for an immediately interactive experience, but can switch anytime
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('esh_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored user', e);
      }
    }
    // Default to Customer
    return mockUsers[0];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('esh_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('esh_auth_user');
    }
  }, [user]);

  const login = async (email: string, role?: UserRole): Promise<boolean> => {
    // Simulate brief network latency
    await new Promise(res => setTimeout(res, 250));

    // Find existing mock user by email, or role, or default
    let target = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!target && role) {
      target = mockUsers.find(u => u.role === role);
    }
    if (!target) {
      target = mockUsers[0];
    }
    setUser(target);
    return true;
  };

  const register = async (userData: Partial<User>): Promise<boolean> => {
    await new Promise(res => setTimeout(res, 300));
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: userData.name || 'New Member',
      email: userData.email || `user${Date.now()}@example.com`,
      phone: userData.phone || '+251 91 000 0000',
      role: userData.role || 'customer',
      city: userData.city || 'Adama',
      subCityOrKebele: userData.subCityOrKebele || 'Bole Sub-city',
      createdAt: new Date().toISOString(),
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: UserRole | 'guest') => {
    if (role === 'guest') {
      setUser(null);
    } else if (role === 'customer') {
      setUser(mockUsers.find(u => u.role === 'customer') || mockUsers[0]);
    } else if (role === 'provider') {
      setUser(mockUsers.find(u => u.role === 'provider') || mockUsers[2]);
    } else if (role === 'admin') {
      setUser(mockUsers.find(u => u.role === 'admin') || mockUsers[5]);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        switchRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
