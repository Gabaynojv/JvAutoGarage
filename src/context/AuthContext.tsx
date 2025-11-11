
"use client";

import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/data';
import { users as initialUsers } from '@/lib/data';

type AuthContextType = {
  user: User | null;
  login: (email: string) => boolean;
  logout: () => void;
  signup: (name: string, email: string) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // This state will now be the single source of truth for users
  const [users, setUsers] = useState<User[]>(initialUsers);
  const router = useRouter();

  const login = useCallback((email: string) => {
    const foundUser = users.find((u) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  }, [users]);

  const signup = useCallback((name: string, email: string) => {
    const foundUser = users.find((u) => u.email === email);
    if (foundUser) {
      // User already exists
      return false;
    }

    const newUser: User = {
      id: users.length + 1,
      name,
      email,
      role: 'user', // Default role
    };

    // Add the new user to our central user list and log them in
    setUsers(prevUsers => [...prevUsers, newUser]);
    setUser(newUser);
    return true;
  }, [users]);

  const logout = useCallback(() => {
    setUser(null);
    router.push('/');
  }, [router]);
  
  const authContextValue = useMemo(() => ({ user, login, logout, signup }), [user, login, logout, signup]);

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
