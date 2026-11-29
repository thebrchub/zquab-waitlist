import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { apiClient } from '../api/client';

export type MockPreset =
  | 'logged_out'
  | 'needs_onboarding'
  | 'ready_to_join'
  | 'joined_user'
  | 'creator_pending'
  | 'creator_approved'
  | 'creator_rejected';

interface AuthUser {
  user_id: string;
  is_guest: boolean;
  username?: string;
  name?: string;
  email?: string;
  avatar_url?: string;
  is_creator?: boolean;
  approval_status?: 'none' | 'pending' | 'approved' | 'rejected';
  on_waitlist?: boolean;
  waitlist_joined?: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  sessionError: boolean;
  isMocked: boolean;
  loginAsGuest: () => Promise<AuthUser>;
  logout: () => Promise<void>;
  devMockLogin: () => void;
  applyMockPreset: (preset: MockPreset) => void;
  refreshSession: () => Promise<void>;
  clearSession: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const BASE_MOCK_USER: AuthUser = {
  user_id: 'dev_mock_999',
  is_guest: false,
  username: 'srikanth_dev',
  name: 'Srikanth Raj',
  email: 'srikanth.dev@zquab.com',
  avatar_url: '',
  is_creator: false,
  approval_status: 'none',
  on_waitlist: false,
  waitlist_joined: false,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState(false);
  const [isMocked, setIsMocked] = useState(false);

  const refreshSession = async () => {
    try {
      const response = await apiClient.get<{
        id: string;
        username?: string;
        name?: string;
        email?: string;
        avatar_url?: string;
        is_creator?: boolean;
        approval_status?: 'none' | 'pending' | 'approved' | 'rejected';
        on_waitlist?: boolean;
        waitlist_joined?: boolean;
        user_waitlist_joined?: boolean;
      }>('/users/me');
      const userData = response.data;
      if (!userData) throw new Error('Empty session response');

      setUser({
        user_id: userData.id,
        is_guest: false,
        username: userData.username,
        name: userData.name,
        email: userData.email,
        avatar_url: userData.avatar_url,
        is_creator: userData.is_creator || false,
        approval_status: userData.approval_status || 'none',
        on_waitlist: Boolean(userData.on_waitlist || userData.user_waitlist_joined),
        waitlist_joined: Boolean(
          userData.waitlist_joined || userData.user_waitlist_joined || userData.on_waitlist,
        ),
      });
      setIsMocked(false);
      setSessionError(false);
    } catch (error: unknown) {
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? error.status
          : undefined;
      if (status === 401 || status === 403) {
        setUser(null);
        setIsMocked(false);
        setSessionError(false);
      } else {
        console.error('Session check failed:', error);
        setSessionError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsGuest = async () => {
    const response = await apiClient.post<AuthUser>('/auth/guest');
    if (!response.data) throw new Error('Guest login returned no user');
    setUser(response.data);
    setIsMocked(false);
    return response.data;
  };

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setUser(null);
      setIsMocked(false);
    }
  };

  const applyMockPreset = (preset: MockPreset) => {
    if (!import.meta.env.DEV) return;
    setIsLoading(false);
    setIsMocked(true);

    switch (preset) {
      case 'logged_out':
        setUser(null);
        break;
      case 'needs_onboarding':
        setUser({
          ...BASE_MOCK_USER,
          username: undefined,
          on_waitlist: false,
          waitlist_joined: false,
          is_creator: false,
          approval_status: 'none',
        });
        break;
      case 'ready_to_join':
        setUser({
          ...BASE_MOCK_USER,
          on_waitlist: false,
          waitlist_joined: false,
          is_creator: false,
          approval_status: 'none',
        });
        break;
      case 'joined_user':
        setUser({
          ...BASE_MOCK_USER,
          on_waitlist: true,
          waitlist_joined: true,
          is_creator: false,
          approval_status: 'none',
        });
        break;
      case 'creator_pending':
        setUser({
          ...BASE_MOCK_USER,
          on_waitlist: true,
          waitlist_joined: true,
          is_creator: true,
          approval_status: 'pending',
        });
        break;
      case 'creator_approved':
        setUser({
          ...BASE_MOCK_USER,
          on_waitlist: true,
          waitlist_joined: true,
          is_creator: true,
          approval_status: 'approved',
        });
        break;
      case 'creator_rejected':
        setUser({
          ...BASE_MOCK_USER,
          on_waitlist: true,
          waitlist_joined: true,
          is_creator: true,
          approval_status: 'rejected',
        });
        break;
    }
  };

  const devMockLogin = () => {
    applyMockPreset('ready_to_join');
  };

  const clearSession = () => {
    setUser(null);
    setIsMocked(false);
  };

  useEffect(() => {
    const sessionTimer = window.setTimeout(() => {
      void refreshSession();
    }, 0);

    return () => window.clearTimeout(sessionTimer);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        sessionError,
        isMocked,
        loginAsGuest,
        logout,
        devMockLogin,
        applyMockPreset,
        refreshSession,
        clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};