
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { getAuthToken, getIsAuthenticate, getUser, removeAuthToken, removeIsAuth, removeLanguageId, removeRoleId, removeUser, removeUserId, setLanguageId, setRoleId, setUser, setUserId } from '../utils/LocalStorageUtil';
import { User } from '../model/User';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean; // Add loading state
  loggedIn: () => void;
  logout: () => void;
  hasRole: (allowedRoles: number[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // Start as loading

  // Wrap logout in useCallback to prevent it from changing on every render
  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);

    // Clear localStorage
    removeAuthToken();
    removeUser();
    removeRoleId();
    removeIsAuth();
    removeLanguageId();
    removeUserId();
  }, []);

  // Check authentication status on mount - ONLY ONCE
  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = getAuthToken();
        const userData = getUser();
        const authStatus = token ? true : false;
        console.log("When reload page");

        if (token && userData && authStatus) {
          setUser(userData as User);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Failed to parse user data:', error);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false); // Done checking
      }
    };

    checkAuth();
  }, []); // Empty array - run only once on mount

  const loggedIn = useCallback(() => {
    console.log("AuthContext");

    const currentUser = getUser() as User;
    if (!currentUser) return;

    setUser(currentUser);
    setRoleId(currentUser.roleId);
    setUserId(currentUser.id);
    setLanguageId(currentUser.languageId)
    setIsAuthenticated(true);
  }, []);


  const hasRole = useCallback((allowedRoles: number[]): boolean => {
    if (!user) return false;
    return allowedRoles.includes(user.roleId);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, loggedIn, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  // console.log("useAuth", context);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};