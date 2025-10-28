import React, { useState } from 'react';
import { Table, Card, Button, Form, Input, DatePicker, Select, Modal, Tabs, Statistic, Row, Col } from 'antd';
import { PlusOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Bar } from 'react-chartjs-2';

const { TabPane } = Tabs;
const { Option } = Select;

const CompanyAccounts = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // 模拟数据
  const incomeData = [
    {
      key: '1',
      date: '2023-04-01',
      amount: 50000,
      category: '销售收入',
      description: '产品A销售',
    },
    {
      key: '2',
      date: '2023-04-15',
      amount: 30000,
      category: '服务收入',
      description: '咨询服务',
    },
  ];

  const expenseData = [
    {
      key: '1',
      date: '2023-04-05',
      amount: 20000,
      category: '原材料',
      description: '采购原材料',
    },
    {
      key: '2',
      date: '2023-04-10',
      amount: 15000,
      category: '工资',
      description: '员工工资',
    },
    {
      key: '3',
      date: '2023-04-20',
      amount: 5000,
      category: '水电费',
      description: '办公室水电费',
    },
  ];

  // 图表数据
  const chartData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    datasets: [
      {
        label: '收入',
        data: [120000, 150000, 130000, 180000, 160000, 200000],
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
      {
        label: '支出',
        data: [80000, 100000, 90000, 110000, 95000, 120000],
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
      {
        label: '利润',
        data: [40000, 50000, 40000, 70000, 65000, 80000],
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
    ],
  };

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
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
      render: () => (
        <span>
          <Button type="link">编辑</Button>
          <Button type="link" danger>删除</Button>
        </span>
      ),
    },
  ];

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        console.log('Form values:', values);
        form.resetFields();
        setIsModalVisible(false);
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  const handleCancel = () => {
    form.resetFields();
    setIsModalVisible(false);
  };

  return (
    <div>
      <h1>公司账目管理</h1>

      <Row gutter={16} style={{ marginBottom: '20px' }}>
        <Col span={8}>
          <Card>
            <Statistic
              title="本月收入"
              value={80000}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix="¥"
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="本月支出"
              value={40000}
              precision={2}
              valueStyle={{ color: '#cf1322' }}
              prefix="¥"
              suffix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="本月利润"
              value={40000}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix="¥"
            />
          </Card>
        </Col>
      </Row>

      <Card title="收支利润趋势" style={{ marginBottom: '20px' }}>
        <Bar 
          data={chartData} 
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: 'top',
              },
              title: {
                display: true,
                text: '月度收支利润情况'
              }
            }
          }}
        />
      </Card>

      <Card 
        title="账目明细" 
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={showModal}>添加记录</Button>}
      >
        <Tabs defaultActiveKey="income">
          <TabPane tab="收入" key="income">
            <Table columns={columns} dataSource={incomeData} />
          </TabPane>
          <TabPane tab="支出" key="expense">
            <Table columns={columns} dataSource={expenseData} />
          </TabPane>
        </Tabs>
      </Card>

      <Modal
        title="添加记录"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select>
              <Option value="income">收入</Option>
              <Option value="expense">支出</Option>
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
              <Option value="sales">销售收入</Option>
              <Option value="service">服务收入</Option>
              <Option value="materials">原材料</Option>
              <Option value="salary">工资</Option>
              <Option value="utilities">水电费</Option>
              <Option value="rent">房租</Option>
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
    </div>
  );
};

export default CompanyAccounts;