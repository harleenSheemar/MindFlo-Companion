import { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../utils/api';
import { getCurrentUser, setUserSession, removeUserSession, isAuthenticated } from '../utils/authUtils';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initSession = async () => {
      const user = getCurrentUser();

      if (user) {
        setCurrentUser(user);
        localStorage.setItem("userId", user._id || user.id);
      } else {
        removeUserSession();
        localStorage.removeItem("userId");
      }

      setLoading(false);
    };

    initSession();
  }, []);

  const startAnonymousSession = async () => {
    try {
      setError(null);
      const response = await authAPI.startAnonymousSession();
      const { token, user } = response.data;
      setUserSession(token, user);
      setCurrentUser(user);
      localStorage.setItem("userId", user._id || user.id);
      return user;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to start session');
      throw err;
    }
  };

  const logout = () => {

    removeUserSession();

    localStorage.removeItem("userId"); 

    setCurrentUser(null);

  };

  const createNewSession = async () => {
    if (currentUser || localStorage.getItem('token')) {
      const err = new Error('Please logout from the current session before creating a new one.');
      setError(err.message);
      throw err;
    }

    removeUserSession();
    localStorage.removeItem("userId");
    setCurrentUser(null);
    return startAnonymousSession();
  };

  const updateProfile = async (userData) => {

    try {

      setError(null);

      const response = await authAPI.updateProfile(userData);

      const { user, token } = response.data;
      const mergedUser = {
        ...currentUser,
        ...user,
      };

      setUserSession(token, mergedUser);

      setCurrentUser(mergedUser);
      localStorage.setItem("userId", mergedUser._id || mergedUser.id);

      return mergedUser;

    } catch (err) {

      setError(err.response?.data?.message || 'Profile update failed');

      throw err;

    }

  };
  const value = {
    currentUser,
    isLoggedIn: !!currentUser,
    isAuthenticated: isAuthenticated(),
    loading,
    error,
    startAnonymousSession,
    createNewSession,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}