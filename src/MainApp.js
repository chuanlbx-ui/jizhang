import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import './App.css';

// 导入组件
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CompanyAccounts from './pages/CompanyAccounts';
import FamilyAccounts from './pages/FamilyAccounts';
import SixAccountsPlanner from './pages/SixAccountsPlanner';
import SalaryAllocation from './pages/SalaryAllocation';
import TransactionEntry from './pages/TransactionEntry';
import Login from './pages/Login';
import Register from './pages/Register';
import { useAppContext } from './context/AppContext';

const { Content } = Layout;

const PrivateRoute = ({ children }) => {
  const { state: { isAuthenticated, loading } } = useAppContext();
  return !isAuthenticated && !loading ? <Navigate to="/login" /> : children;
};

const MainApp = () => {
  const { loadUser } = useAppContext();

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Sidebar />
        <Layout className="site-layout">
          <Content style={{ margin: '16px' }}>
            <div className="site-layout-background" style={{ padding: 24, minHeight: 360 }}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/transaction-entry" element={<PrivateRoute><TransactionEntry /></PrivateRoute>} />
                <Route path="/company" element={<PrivateRoute><CompanyAccounts /></PrivateRoute>} />
                <Route path="/family" element={<PrivateRoute><FamilyAccounts /></PrivateRoute>} />
                <Route path="/six-accounts" element={<PrivateRoute><SixAccountsPlanner /></PrivateRoute>} />
                <Route path="/salary-allocation" element={<PrivateRoute><SalaryAllocation /></PrivateRoute>} />
              </Routes>
            </div>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
}

export default MainApp;