import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getMeApi } from '../services/api';
import { useApiData } from '../hooks/useApiData';

const RoleContext = createContext();

const GUEST_USER = {
  id: null,
  name: 'Visitante',
  role: 'guest',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  username: 'visitante'
};

export const RoleProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState(() => Boolean(localStorage.getItem('fioafio_token')));
  const [currentRole, setCurrentRole] = useState(() => (
    localStorage.getItem('fioafio_token') ? (localStorage.getItem('fioafio_role') || 'guest') : 'guest'
  ));
  const [currentUserId, setCurrentUserId] = useState(() => (
    localStorage.getItem('fioafio_token') ? (localStorage.getItem('fioafio_userId') || null) : null
  ));

  const { data: authUser, isLoading, isError } = useApiData('authMe', getMeApi, {
    enabled: hasToken,
    retry: false,
  });

  const logout = useCallback(() => {
    setHasToken(false);
    setCurrentUserId(null);
    setCurrentRole('guest');
    localStorage.removeItem('fioafio_token');
    localStorage.removeItem('fioafio_refresh_token');
    localStorage.removeItem('fioafio_userId');
    localStorage.setItem('fioafio_role', 'guest');
    queryClient.removeQueries({ queryKey: ['authMe'] });
    queryClient.removeQueries({ queryKey: ['purchases'] });
    queryClient.removeQueries({ queryKey: ['conversations'] });
    queryClient.removeQueries({ queryKey: ['salesReport'] });
    queryClient.removeQueries({ queryKey: ['adminDashboard'] });
    queryClient.removeQueries({ queryKey: ['users'] });
  }, [queryClient]);

  useEffect(() => {
    if (hasToken && isError) {
      logout();
    }
  }, [hasToken, isError, logout]);

  useEffect(() => {
    if (authUser?.id) {
      setCurrentUserId(authUser.id);
      setCurrentRole(authUser.role || 'user');
      localStorage.setItem('fioafio_userId', authUser.id);
      localStorage.setItem('fioafio_role', authUser.role || 'user');
    }
  }, [authUser]);

  const currentUser = hasToken && authUser?.id ? authUser : GUEST_USER;
  const isLoggedIn = hasToken && currentRole !== 'guest' && Boolean(currentUser?.id);

  const switchRole = (role) => {
    if (role === 'guest') {
      logout();
    }
  };

  const selectUser = (user) => {
    if (!user) {
      logout();
      return;
    }
    const tokenExists = Boolean(localStorage.getItem('fioafio_token'));
    setHasToken(tokenExists);
    setCurrentUserId(user.id);
    setCurrentRole(user.role);
    localStorage.setItem('fioafio_userId', user.id);
    localStorage.setItem('fioafio_role', user.role);
    queryClient.setQueryData(['authMe'], user);
  };

  const updateCurrentRole = (role) => {
    setCurrentRole(role);
    localStorage.setItem('fioafio_role', role);
    queryClient.invalidateQueries({ queryKey: ['authMe'] });
  };

  if (hasToken && isLoading) {
    return <div className="p-8 text-center" role="status">Conectando à API do Fio a Fio…</div>;
  }

  return (
    <RoleContext.Provider value={{ currentRole, currentUser, isLoggedIn, switchRole, selectUser, logout, updateCurrentRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
