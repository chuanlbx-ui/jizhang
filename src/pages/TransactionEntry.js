import React, { useState } from 'react';
import { 
  Card, Form, Input, Button, Select, DatePicker, 
  InputNumber, Table, message, Row, Col, Typography, Divider 
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';

const { Title } = Typography;
const { Option } = Select;

// 账户类型枚举
const AccountTypes = {
  NECESSARY_EXPENSE: '必要开支',
  FINANCIAL_FREEDOM: '财务自由',
  LONG_TERM_SAVINGS: '长期储蓄',
  ENTERTAINMENT: '享乐账户',
  CHARITY: '慈善账户',
  EDUCATION: '教育账户'
};

// 交易类型枚举
const TransactionTypes = {
  INCOME: '收入',
  EXPENSE: '支出'
};

// 所有者类型枚举
const OwnerTypes = {
  JOINT: '共同账户',
  HUSBAND: '丈夫账户',
  WIFE: '妻子账户',
  COMPANY: '公司账户'
};

const TransactionEntry = () => {
  const [form] = Form.useForm();
  const { state, dispatch } = useAppContext();
  const { transactions } = state;

  // 提交表单
  const onFinish = async (values) => {
    try {
      const newTransaction = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
      };
      const res = await axios.post('/api/transactions', newTransaction);

      dispatch({ type: 'ADD_TRANSACTION', payload: res.data });
      
      message.success('交易记录已添加');
      form.resetFields();
    } catch (err) {
      console.error('Failed to add transaction:', err);
      message.error('添加交易记录失败');
    }
  };

  // 删除交易记录
  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    message.success('交易记录已删除');
  };

  // 表格列定义
  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      sorter: (a, b) => moment(a.date).unix() - moment(b.date).unix(),
    },
    {
      title: '类型',
      dataIndex: 'transactionType',
      key: 'transactionType',
      render: (text) => TransactionTypes[text] || text,
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (text, record) => (
        <span style={{ color: record.transactionType === 'INCOME' ? 'green' : 'red' }}>
          {record.transactionType === 'INCOME' ? '+' : '-'}{text}
        </span>
      ),
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '账户类型',
      dataIndex: 'accountType',
      key: 'accountType',
      render: (text) => AccountTypes[text] || text,
    },
    {
      title: '所有者',
      dataIndex: 'owner',
      key: 'owner',
      render: (text) => OwnerTypes[text] || text,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />} 
          onClick={() => handleDelete(record.id)}
        />
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2}>记账录入</Title>
      <Divider />
      
      <Row gutter={24}>
        <Col span={24} lg={10}>
          <Card title="添加新交易记录" bordered={false}>
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              initialValues={{
                transactionType: 'EXPENSE',
                date: moment(),
                owner: 'JOINT',
                accountType: 'NECESSARY_EXPENSE'
              }}
            >
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="date"
                    label="日期"
                    rules={[{ required: true, message: '请选择日期' }]}
                  >
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="transactionType"
                    label="交易类型"
                    rules={[{ required: true, message: '请选择交易类型' }]}
                  >
                    <Select>
                      <Option value="INCOME">收入</Option>
                      <Option value="EXPENSE">支出</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="amount"
                label="金额"
                rules={[{ required: true, message: '请输入金额' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  min={0}
                  step={0.01}
                  precision={2}
                  placeholder="请输入金额"
                />
              </Form.Item>

              <Form.Item
                name="description"
                label="描述"
                rules={[{ required: true, message: '请输入描述' }]}
              >
                <Input placeholder="请输入交易描述" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="owner"
                    label="所有者"
                    rules={[{ required: true, message: '请选择所有者' }]}
                  >
                    <Select>
                      <Option value="JOINT">共同账户</Option>
                      <Option value="HUSBAND">丈夫账户</Option>
                      <Option value="WIFE">妻子账户</Option>
                      <Option value="COMPANY">公司账户</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="accountType"
                    label="账户类型"
                    rules={[{ required: true, message: '请选择账户类型' }]}
                  >
                    <Select>
                      <Option value="NECESSARY_EXPENSE">必要开支</Option>
                      <Option value="FINANCIAL_FREEDOM">财务自由</Option>
                      <Option value="LONG_TERM_SAVINGS">长期储蓄</Option>
                      <Option value="ENTERTAINMENT">享乐账户</Option>
                      <Option value="CHARITY">慈善账户</Option>
                      <Option value="EDUCATION">教育账户</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<PlusOutlined />} block>
                  添加记录
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
        
        <Col span={24} lg={14}>
          <Card title="交易记录" bordered={false}>
            <Table
              columns={columns}
              dataSource={transactions}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: 'max-content' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TransactionEntry;