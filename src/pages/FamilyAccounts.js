import React, { useState, useEffect } from 'react';
import { Tabs, Card, Table, Button, Modal, Form, Input, Select, DatePicker, Row, Col, Statistic, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, WalletOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons';
import { useAppContext } from '../context/AppContext';
import axios from 'axios';

const { TabPane } = Tabs;
const { Option } = Select;

const FamilyAccounts = () => {
  const [isTransactionModalVisible, setIsTransactionModalVisible] = useState(false);
  const [isAccountModalVisible, setIsAccountModalVisible] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [transactionForm] = Form.useForm();
  const [accountForm] = Form.useForm();
  const { state, dispatch } = useAppContext();
  const { accounts, transactions } = state;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accountsRes, transactionsRes] = await Promise.all([
          axios.get('/api/accounts'),
          axios.get('/api/transactions'),
        ]);
        dispatch({ type: 'SET_ACCOUNTS', payload: accountsRes.data });
        dispatch({ type: 'SET_TRANSACTIONS', payload: transactionsRes.data });
      } catch (error) {
        message.error('数据加载失败');
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch]);

  const jointAccountsData = accounts.filter(a => a.owner === 'JOINT');
  const husbandAccountsData = accounts.filter(a => a.owner === 'HUSBAND');
  const wifeAccountsData = accounts.filter(a => a.owner === 'WIFE');

  const handleEditAccount = (account) => {
    setEditingAccount(account);
    accountForm.setFieldsValue(account);
    setIsAccountModalVisible(true);
  };

  const handleDeleteAccount = (accountId) => {
    setLoading(true);
    dispatch({ type: 'DELETE_ACCOUNT', payload: accountId });
    message.success('账户删除成功');
    setLoading(false);
  };

  const accountColumns = [
    {
      title: '账户名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '账户类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '余额',
      dataIndex: 'balance',
      key: 'balance',
      render: (text) => `¥${text.toLocaleString()}`,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => showTransactionModal(record)}>添加交易</Button>
          <Button type="link" onClick={() => handleEditAccount(record)}>编辑</Button>
          <Popconfirm
            title="确定要删除此账户吗？"
            onConfirm={() => handleDeleteAccount(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    transactionForm.setFieldsValue(transaction);
    setIsTransactionModalVisible(true);
  };

  const handleDeleteTransaction = (transactionId) => {
    setLoading(true);
    dispatch({ type: 'DELETE_TRANSACTION', payload: transactionId });
    message.success('交易删除成功');
    setLoading(false);
  };

  const transactionColumns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '账户',
      dataIndex: 'accountName',
      key: 'accountName',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (text) => `¥${text.toLocaleString()}`,
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => handleEditTransaction(record)}>编辑</Button>
          <Popconfirm
            title="确定要删除此交易吗？"
            onConfirm={() => handleDeleteTransaction(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  const showTransactionModal = (account) => {
    setEditingTransaction(null);
    transactionForm.resetFields();
    transactionForm.setFieldsValue({
      accountName: account.name,
    });
    setIsTransactionModalVisible(true);
  };

  const showAccountModal = () => {
    setEditingAccount(null);
    accountForm.resetFields();
    setIsAccountModalVisible(true);
  };

  const handleTransactionOk = () => {
    transactionForm.validateFields()
      .then(values => {
        setLoading(true);
        if (editingTransaction) {
          dispatch({ type: 'EDIT_TRANSACTION', payload: { ...editingTransaction, ...values } });
          message.success('交易更新成功');
        } else {
          const newTransaction = {
            id: Date.now(),
            ...values,
            amount: parseFloat(values.amount)
          };
          dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
          message.success('交易添加成功');
        }
        transactionForm.resetFields();
        setIsTransactionModalVisible(false);
        setEditingTransaction(null);
        setLoading(false);
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  const handleAccountOk = () => {
    accountForm.validateFields()
      .then(values => {
        setLoading(true);
        if (editingAccount) {
          dispatch({ type: 'EDIT_ACCOUNT', payload: { ...editingAccount, ...values } });
          message.success('账户更新成功');
        } else {
          const newAccount = {
            id: Date.now(),
            ...values,
            balance: parseFloat(values.balance)
          };
          dispatch({ type: 'ADD_ACCOUNT', payload: newAccount });
          message.success('账户添加成功');
        }
        accountForm.resetFields();
        setIsAccountModalVisible(false);
        setEditingAccount(null);
        setLoading(false);
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  const handleTransactionCancel = () => {
    setIsTransactionModalVisible(false);
    setEditingTransaction(null);
  };

  const handleAccountCancel = () => {
    setIsAccountModalVisible(false);
    setEditingAccount(null);
  };

  const calculateTotalAssets = () => {
    return accounts.reduce((sum, account) => sum + account.balance, 0);
  };

  return (
    <Spin spinning={loading} tip="处理中...">
      <div style={{ padding: '24px' }}>
        <h1>家庭账户管理</h1>

        <Row gutter={16} style={{ marginBottom: '20px' }}>
          <Col span={8}>
            <Card>
              <Statistic
                title="家庭总资产"
                value={calculateTotalAssets()}
                precision={2}
                valueStyle={{ color: '#1890ff' }}
                prefix="¥"
                suffix={<WalletOutlined />}
              />
            </Card>
          </Col>
          <Col span={8}>
            <Card>
              <Statistic
                title="共同账户总额"
                value={jointAccountsData.reduce((sum, account) => sum + account.balance, 0)}
                precision={2}
                valueStyle={{ color: '#3f8600' }}
                prefix="¥"
                suffix={<TeamOutlined />}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card>
              <Statistic
                title="丈夫账户总额"
                value={husbandAccountsData.reduce((sum, account) => sum + account.balance, 0)}
                precision={2}
                valueStyle={{ color: '#1890ff' }}
                prefix="¥"
                suffix={<UserOutlined />}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card>
              <Statistic
                title="妻子账户总额"
                value={wifeAccountsData.reduce((sum, account) => sum + account.balance, 0)}
                precision={2}
                valueStyle={{ color: '#1890ff' }}
                prefix="¥"
                suffix={<UserOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Card 
          title="账户管理" 
          style={{ marginBottom: '20px' }} 
          extra={<Button type="primary" icon={<PlusOutlined />} onClick={showAccountModal}>添加账户</Button>}
        >
          <Tabs defaultActiveKey="joint">
            <TabPane tab="夫妻共同账户" key="joint">
              <Table columns={accountColumns} dataSource={jointAccountsData} rowKey="id" />
            </TabPane>
            <TabPane tab="丈夫账户" key="husband">
              <Table columns={accountColumns} dataSource={husbandAccountsData} rowKey="id" />
            </TabPane>
            <TabPane tab="妻子账户" key="wife">
              <Table columns={accountColumns} dataSource={wifeAccountsData} rowKey="id" />
            </TabPane>
          </Tabs>
        </Card>

        <Card title="最近交易记录">
          <Table columns={transactionColumns} dataSource={transactions} rowKey="id" />
        </Card>

        <Modal
          title={editingTransaction ? '编辑交易记录' : '添加交易记录'}
          visible={isTransactionModalVisible}
          onOk={handleTransactionOk}
          onCancel={handleTransactionCancel}
        >
          <Form
            form={transactionForm}
            layout="vertical"
          >
            <Form.Item
              name="accountName"
              label="账户"
              rules={[{ required: true, message: '请选择账户' }]}
            >
              <Input disabled />
            </Form.Item>
            <Form.Item
              name="type"
              label="交易类型"
              rules={[{ required: true, message: '请选择交易类型' }]}
            >
              <Select>
                <Option value="income">收入</Option>
                <Option value="expense">支出</Option>
                <Option value="transfer">转账</Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="date"
              label="日期"
              rules={[{ required: true, message: '请选择日期' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="amount"
              label="金额"
              rules={[{ required: true, message: '请输入金额' }]}
            >
              <Input prefix="¥" type="number" />
            </Form.Item>
            <Form.Item
              name="category"
              label="分类"
              rules={[{ required: true, message: '请选择分类' }]}
            >
              <Select>
                <Option value="salary">工资</Option>
                <Option value="bonus">奖金</Option>
                <Option value="investment">投资收益</Option>
                <Option value="food">餐饮</Option>
                <Option value="shopping">购物</Option>
                <Option value="housing">住房</Option>
                <Option value="transportation">交通</Option>
                <Option value="entertainment">娱乐</Option>
                <Option value="education">教育</Option>
                <Option value="medical">医疗</Option>
                <Option value="charity">公益</Option>
                <Option value="other">其他</Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="description"
              label="描述"
            >
              <Input.TextArea />
            </Form.Item>
          </Form>
        </Modal>

        <Modal
          title={editingAccount ? '编辑账户' : '添加新账户'}
          visible={isAccountModalVisible}
          onOk={handleAccountOk}
          onCancel={handleAccountCancel}
        >
          <Form
            form={accountForm}
            layout="vertical"
          >
            <Form.Item
              name="name"
              label="账户名称"
              rules={[{ required: true, message: '请输入账户名称' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="type"
              label="账户类型"
              rules={[{ required: true, message: '请选择账户类型' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="balance"
              label={editingAccount ? '余额' : '初始余额'}
              rules={[{ required: true, message: '请输入余额' }]}
            >
              <Input prefix="¥" type="number" />
            </Form.Item>
            <Form.Item
              name="owner"
              label="账户归属"
              rules={[{ required: true, message: '请选择账户归属' }]}
            >
              <Select>
                <Option value="JOINT">夫妻共同</Option>
                <Option value="HUSBAND">丈夫</Option>
                <Option value="WIFE">妻子</Option>
              </Select>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </Spin>
  );
};

export default FamilyAccounts;