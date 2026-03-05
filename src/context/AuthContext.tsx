import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  changePassword: (newPassword: string) => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'faculty' | 'staff' | 'admin' | 'transport';
  department?: string;
  year?: string;
  rollNumber?: string;
  employeeId?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  // Store users and passwords in state (for demo purposes only)
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Jagadeesh',
      email: 'jagadeesh2006@gmail.com',
      role: 'admin',
      department: 'Computer Science',
      year: 'N/A',
      rollNumber: 'N/A',
      employeeId: 'JAG001',
    },
  ]);
  const [userPasswords, setUserPasswords] = useState<Record<string, string>>({
    'jagadeesh2006@gmail.com': 'jaga@2006'
  });

  const login = async (email: string, inputPassword: string): Promise<boolean> => {
    // Custom authentication
    const foundUser = users.find(u => u.email === email);
    if (foundUser && userPasswords[email] === inputPassword) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    // Check if user already exists
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      return false;
    }

    // Create new user
    const newUser: User = {
      id: (users.length + 1).toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      department: userData.department,
      year: userData.year,
      rollNumber: userData.rollNumber,
      employeeId: userData.employeeId,
    };

    // Add user to users array and store password
    setUsers(prev => [...prev, newUser]);
    setUserPasswords(prev => ({ ...prev, [userData.email]: userData.password }));
    
    return true;
  };

  // Add a function to change the password
  const changePassword = (newPassword: string) => {
    if (user) {
      setUserPasswords(prev => ({ ...prev, [user.email]: newPassword }));
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    changePassword, // Expose changePassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};