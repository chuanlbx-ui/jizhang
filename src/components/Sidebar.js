import React from 'react';
import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  BankOutlined,
  TeamOutlined,
  WalletOutlined,
  DollarOutlined,
  FormOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { useAppContext } from '../context/AppContext';

const { Sider } = Layout;

const Sidebar = () => {
  const location = useLocation();
  const { state: { isAuthenticated }, logout } = useAppContext();
  
  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: <Link to="/">仪表盘</Link>,
    },
    {
      key: '/transaction-entry',
      icon: <FormOutlined />,
      label: <Link to="/transaction-entry">记账录入</Link>,
    },
    {
      key: '/company',
      icon: <BankOutlined />,
      label: <Link to="/company">公司账目</Link>,
    },
    {
      key: '/family',
      icon: <TeamOutlined />,
      label: <Link to="/family">家庭账户</Link>,
    },
    {
      key: '/six-accounts',
      icon: <WalletOutlined />,
      label: <Link to="/six-accounts">六个账户理财表</Link>,
    },
    {
      key: '/salary-allocation',
      icon: <DollarOutlined />,
      label: <Link to="/salary-allocation">工资分配</Link>,
    },
  ];

  if (isAuthenticated) {
    menuItems.push({
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出',
      onClick: logout,
    });
  }

  return (
    <Sider width={200} className="site-layout-background">
      <div className="logo" style={{ height: '32px', margin: '16px', background: 'rgba(255, 255, 255, 0.3)' }} />
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        style={{ height: '100%', borderRight: 0 }}
        items={menuItems}
        theme="dark"
      />
    </Sider>
  );
};

export default Sidebar;