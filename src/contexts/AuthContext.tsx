'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Admin, LoginRequest, ChangePasswordRequest, AuthState, AuthContextType } from '@/types/auth';
import { authApi } from '@/lib/api';
import { authUtils, tokenManager, adminManager, sessionManager } from '@/lib/auth';
import toast from 'react-hot-toast';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    admin: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        console.log('AuthContext: Initializing auth state');
        const token = tokenManager.getToken();
        const admin = adminManager.getAdmin();

        console.log('AuthContext: Found token:', !!token);
        console.log('AuthContext: Found admin:', !!admin);

        if (token && admin && !tokenManager.isTokenExpired(token)) {
          console.log('AuthContext: Valid token found, setting authenticated state');
          setState({
            admin,
            token,
            refreshToken: tokenManager.getRefreshToken(),
            isAuthenticated: true,
            isLoading: false,
          });

          // Setup token refresh and session management
          authUtils.setupTokenRefresh();
          sessionManager.setupInactivityTimer();
        } else {
          console.log('AuthContext: No valid token, clearing auth data');
          console.log('AuthContext: Token exists:', !!token);
          console.log('AuthContext: Admin exists:', !!admin);
          if (token) {
            console.log('AuthContext: Token expired:', tokenManager.isTokenExpired(token));
          }
          // Token expired or invalid, clear auth data
          authUtils.handleLogout();
          setState(prev => ({
            ...prev,
            isAuthenticated: false,
            isLoading: false,
          }));
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authUtils.handleLogout();
        setState(prev => ({
          ...prev,
          isAuthenticated: false,
          isLoading: false,
        }));
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginRequest): Promise<void> => {
    try {
      console.log('AuthContext: Starting login process');
      setState(prev => ({ ...prev, isLoading: true }));

      console.log('AuthContext: Calling authApi.login with credentials:', credentials);
      const response = await authApi.login(credentials);
      console.log('AuthContext: Login API response:', response);
      
      // Handle login response
      authUtils.handleLoginResponse(response);
      
      // Update state
      setState({
        admin: response.admin,
        token: response.token,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      });

      // Setup session management
      sessionManager.startSession();
      authUtils.setupTokenRefresh();
      sessionManager.setupInactivityTimer();

      console.log('AuthContext: Login completed successfully');
      toast.success('Login successful!');
    } catch (error: any) {
      console.error('AuthContext: Login error:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      const message = error.response?.data?.message || error.message || 'Login failed';
      console.error('AuthContext: Error message:', message);
      toast.error(message);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Call logout API if token exists
      if (state.token) {
        await authApi.logout();
      }
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with local logout even if API fails
    } finally {
      // Clear local auth data
      authUtils.handleLogout();
      sessionManager.clearSession();
      
      // Update state
      setState({
        admin: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
      });

      toast.success('Logged out successfully');
    }
  };

  const changePassword = async (data: ChangePasswordRequest): Promise<void> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));

      await authApi.changePassword(data);
      
      setState(prev => ({ ...prev, isLoading: false }));
      toast.success('Password changed successfully!');
    } catch (error: any) {
      setState(prev => ({ ...prev, isLoading: false }));
      const message = error.response?.data?.message || 'Password change failed';
      toast.error(message);
      throw error;
    }
  };

  const refreshAuth = async (): Promise<void> => {
    try {
      const refreshToken = tokenManager.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await authApi.refreshToken(refreshToken);
      
      // Update tokens
      tokenManager.setTokens(response.token, response.refreshToken);
      
      // Update state
      setState(prev => ({
        ...prev,
        token: response.token,
        refreshToken: response.refreshToken,
      }));

      // Setup token refresh again
      authUtils.setupTokenRefresh();
    } catch (error) {
      console.error('Token refresh failed:', error);
      // If refresh fails, logout user
      await logout();
      throw error;
    }
  };

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    changePassword,
    refreshAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Higher-order component for protected routes
export const withAuth = <P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> => {
  return (props: P) => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      );
    }

    if (!isAuthenticated) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      return null;
    }

    return <Component {...props} />;
  };
};

export default AuthContext;
