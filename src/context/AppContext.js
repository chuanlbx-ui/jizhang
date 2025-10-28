import React, { createContext, useReducer, useContext } from 'react';
import axios from 'axios';

// API 基础 URL 配置
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? process.env.REACT_APP_API_URL || '' 
  : 'http://localhost:5000';

// 配置 axios 默认基础 URL
axios.defaults.baseURL = API_BASE_URL;

// 初始状态
const initialState = {
  token: localStorage.getItem('token'),
  isAuthenticated: null,
  loading: true,
  user: null,
  accounts: [],
  transactions: [],
};

// Reducer 函数
const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        ...action.payload,
        isAuthenticated: true,
        loading: false,
      };
    case 'LOGOUT':
    case 'AUTH_ERROR':
      localStorage.removeItem('token');
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: false,
        user: null,
      };
    case 'USER_LOADED':
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        user: action.payload,
      };
    case 'ADD_ACCOUNT':
      return {
        ...state,
        accounts: [...state.accounts, action.payload],
      };
    case 'EDIT_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.map(account =>
          account.id === action.payload.id ? action.payload : account
        ),
      };
    case 'DELETE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.filter(account => account.id !== action.payload),
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(transaction =>
          transaction.id === action.payload.id ? action.payload : transaction
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(transaction => transaction.id !== action.payload),
      };
    default:
      return state;
  }
};

// 创建 Context
const AppContext = createContext();

// 创建 Provider 组件
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Set auth token header
  if (localStorage.token) {
    axios.defaults.headers.common['x-auth-token'] = localStorage.token;
  } else {
    delete axios.defaults.headers.common['x-auth-token'];
  }

  // Load user
  const loadUser = async () => {
    try {
      const res = await axios.get('/api/auth');
      dispatch({ type: 'USER_LOADED', payload: res.data });
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR' });
    }
  };

  // Register user
  const register = async (username, password) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };
    const body = JSON.stringify({ username, password });

    try {
      const res = await axios.post('/api/auth/register', body, config);
      dispatch({ type: 'REGISTER_SUCCESS', payload: res.data });
      loadUser();
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR' });
    }
  };

  // Login user
  const login = async (username, password) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };
    const body = JSON.stringify({ username, password });

    try {
      const res = await axios.post('/api/auth/login', body, config);
      dispatch({ type: 'LOGIN_SUCCESS', payload: res.data });
      loadUser();
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR' });
    }
  };

  // Logout user
  const logout = () => dispatch({ type: 'LOGOUT' });

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        loadUser,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// 创建自定义 Hook
const useAppContext = () => {
  return useContext(AppContext);
};

export { AppProvider, useAppContext };