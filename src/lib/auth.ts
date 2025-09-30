import { Admin, LoginRequest, LoginResponse, ChangePasswordRequest } from '@/types/auth';

// Token management
export const tokenManager = {
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('admin_token');
  },

  getRefreshToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('admin_refresh_token');
  },

  setTokens: (token: string, refreshToken: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('admin_token', token);
    localStorage.setItem('admin_refresh_token', refreshToken);
  },

  clearTokens: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_refresh_token');
  },

  isTokenExpired: (token: string): boolean => {
    try {
      // Check if it's a JWT token (has 3 parts separated by dots)
      if (!token.includes('.') || token.split('.').length !== 3) {
        console.log('Token is not a JWT, treating as non-expiring');
        return false; // If it's not a JWT, assume it doesn't expire
      }
      
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const isExpired = payload.exp < currentTime;
      console.log('Token expiration check:', { 
        exp: payload.exp, 
        current: currentTime, 
        isExpired 
      });
      return isExpired;
    } catch (error) {
      console.error('Error checking token expiration:', error);
      return true;
    }
  },

  getTokenExpiration: (token: string): Date | null => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  },
};

// Admin data management
export const adminManager = {
  getAdmin: (): Admin | null => {
    if (typeof window === 'undefined') return null;
    const adminData = localStorage.getItem('admin_data');
    return adminData ? JSON.parse(adminData) : null;
  },

  setAdmin: (admin: Admin): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('admin_data', JSON.stringify(admin));
  },

  clearAdmin: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('admin_data');
  },
};

// Authentication utilities
export const authUtils = {
  isAuthenticated: (): boolean => {
    const token = tokenManager.getToken();
    if (!token) return false;
    return !tokenManager.isTokenExpired(token);
  },

  getAuthHeaders: (): Record<string, string> => {
    const token = tokenManager.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },

  handleLoginResponse: (response: LoginResponse): void => {
    tokenManager.setTokens(response.token, response.refreshToken);
    adminManager.setAdmin(response.admin);
  },

  handleLogout: (): void => {
    tokenManager.clearTokens();
    adminManager.clearAdmin();
  },

  // Auto-refresh token before expiration
  setupTokenRefresh: (): void => {
    const token = tokenManager.getToken();
    if (!token) return;

    const expiration = tokenManager.getTokenExpiration(token);
    if (!expiration) return;

    // Refresh token 5 minutes before expiration
    const refreshTime = expiration.getTime() - 5 * 60 * 1000;
    const currentTime = Date.now();

    if (refreshTime > currentTime) {
      const timeUntilRefresh = refreshTime - currentTime;
      setTimeout(() => {
        // This would typically call the refresh API
        // For now, we'll just clear the tokens and redirect to login
        authUtils.handleLogout();
        window.location.href = '/login';
      }, timeUntilRefresh);
    }
  },
};

// Route protection
export const routeProtection = {
  requireAuth: (): boolean => {
    return authUtils.isAuthenticated();
  },

  redirectToLogin: (): void => {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  },

  redirectToDashboard: (): void => {
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
  },
};

// Form validation helpers
export const validationHelpers = {
  validateEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  validatePassword: (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    
    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  },

  validatePasswordMatch: (password: string, confirmPassword: string): boolean => {
    return password === confirmPassword;
  },
};

// Session management
export const sessionManager = {
  startSession: (): void => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem('session_start', Date.now().toString());
  },

  getSessionDuration: (): number => {
    if (typeof window === 'undefined') return 0;
    const startTime = sessionStorage.getItem('session_start');
    return startTime ? Date.now() - parseInt(startTime) : 0;
  },

  clearSession: (): void => {
    if (typeof window === 'undefined') return;
    sessionStorage.removeItem('session_start');
  },

  // Auto-logout after inactivity
  setupInactivityTimer: (timeoutMinutes: number = 30): void => {
    if (typeof window === 'undefined') return;
    
    let inactivityTimer: NodeJS.Timeout;
    
    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        authUtils.handleLogout();
        routeProtection.redirectToLogin();
      }, timeoutMinutes * 60 * 1000);
    };
    
    // Reset timer on user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, resetTimer, true);
    });
    
    // Start the timer
    resetTimer();
  },
};

export default {
  tokenManager,
  adminManager,
  authUtils,
  routeProtection,
  validationHelpers,
  sessionManager,
};
