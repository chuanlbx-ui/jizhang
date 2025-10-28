import React, { useState } from 'react';
import { Card, Table, Tabs, Row, Col, Statistic, Progress, Form, Input, Button, InputNumber, Alert } from 'antd';
import { PieChart } from 'react-minimal-pie-chart';
import { AccountType, AccountAllocationRatio } from '../models/schema';

const { TabPane } = Tabs;

const SixAccountsPlanner = () => {
  const [income, setIncome] = useState(10000);
  const [customRatios, setCustomRatios] = useState({
    NECESSARY: 50,
    FINANCIAL_FREEDOM: 15,
    LONG_TERM_SAVINGS: 10,
    ENTERTAINMENT: 10,
    CHARITY: 5,
    EDUCATION: 10
  });
  const [activeTab, setActiveTab] = useState('joint');

  // 计算分配金额
  const calculateAllocation = (amount, ratio) => {
    return (amount * ratio / 100).toFixed(2);
  };

  // 生成账户分配数据
  const generateAccountData = (owner) => {
    return [
      {
        key: '1',
        accountType: AccountType.NECESSARY,
        ratio: customRatios.NECESSARY,
        amount: calculateAllocation(income, customRatios.NECESSARY),
        owner: owner
      },
      {
        key: '2',
        accountType: AccountType.FINANCIAL_FREEDOM,
        ratio: customRatios.FINANCIAL_FREEDOM,
        amount: calculateAllocation(income, customRatios.FINANCIAL_FREEDOM),
        owner: owner
      },
      {
        key: '3',
        accountType: AccountType.LONG_TERM_SAVINGS,
        ratio: customRatios.LONG_TERM_SAVINGS,
        amount: calculateAllocation(income, customRatios.LONG_TERM_SAVINGS),
        owner: owner
      },
      {
        key: '4',
        accountType: AccountType.ENTERTAINMENT,
        ratio: customRatios.ENTERTAINMENT,
        amount: calculateAllocation(income, customRatios.ENTERTAINMENT),
        owner: owner
      },
      {
        key: '5',
        accountType: AccountType.CHARITY,
        ratio: customRatios.CHARITY,
        amount: calculateAllocation(income, customRatios.CHARITY),
        owner: owner
      },
      {
        key: '6',
        accountType: AccountType.EDUCATION,
        ratio: customRatios.EDUCATION,
        amount: calculateAllocation(income, customRatios.EDUCATION),
        owner: owner
      }
    ];
  };

  // 生成饼图数据
  const generatePieData = () => {
    return [
      { title: '必要开支账户', value: customRatios.NECESSARY, color: '#FF6384' },
      { title: '财务自由账户', value: customRatios.FINANCIAL_FREEDOM, color: '#36A2EB' },
      { title: '长期储蓄账户', value: customRatios.LONG_TERM_SAVINGS, color: '#FFCE56' },
      { title: '玩乐账户', value: customRatios.ENTERTAINMENT, color: '#4BC0C0' },
      { title: '公益账户', value: customRatios.CHARITY, color: '#9966FF' },
      { title: '教育账户', value: customRatios.EDUCATION, color: '#FF9F40' }
    ];
  };

  const columns = [
    {
      title: '账户类型',
      dataIndex: 'accountType',
      key: 'accountType',
    },
    {
      title: '分配比例',
      dataIndex: 'ratio',
      key: 'ratio',
      render: (text) => `${text}%`,
    },
    {
      title: '分配金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (text) => `¥${text}`,
    },
    {
      title: '所有者',
      dataIndex: 'owner',
      key: 'owner',
    },
  ];

  // 处理比例变更
  const handleRatioChange = (key, value) => {
    const newRatios = { ...customRatios, [key]: value };
    const sum = Object.values(newRatios).reduce((a, b) => a + b, 0);
    
    if (sum !== 100) {
      // 可以在这里添加提示或自动调整其他比例
      console.log(`比例总和为 ${sum}%, 应为 100%`);
    }
    
    setCustomRatios(newRatios);
  };

  // 处理收入变更
  const handleIncomeChange = (value) => {
    setIncome(value);
  };

  // 检查比例总和是否为100%
  const isRatioValid = () => {
    const sum = Object.values(customRatios).reduce((a, b) => a + b, 0);
    return sum === 100;
  };

  return (
    <div>
      <h1>六个账户理财表</h1>
      
      <Card title="收入分配设置" style={{ marginBottom: '20px' }}>
        <Row gutter={16}>
          <Col span={12}>
            <Form layout="vertical">
              <Form.Item label="月收入金额">
                <InputNumber
                  style={{ width: '100%' }}
                  min={0}
                  value={income}
                  onChange={handleIncomeChange}
                  formatter={value => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\¥\s?|(,*)/g, '')}
                />
              </Form.Item>
              
              <Form.Item label="自定义分配比例">
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <Form.Item label="必要开支账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.NECESSARY}
                        onChange={(value) => handleRatioChange('NECESSARY', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="财务自由账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.FINANCIAL_FREEDOM}
                        onChange={(value) => handleRatioChange('FINANCIAL_FREEDOM', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="长期储蓄账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.LONG_TERM_SAVINGS}
                        onChange={(value) => handleRatioChange('LONG_TERM_SAVINGS', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="玩乐账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.ENTERTAINMENT}
                        onChange={(value) => handleRatioChange('ENTERTAINMENT', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="公益账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.CHARITY}
                        onChange={(value) => handleRatioChange('CHARITY', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="教育账户">
                      <InputNumber
                        min={0}
                        max={100}
                        value={customRatios.EDUCATION}
                        onChange={(value) => handleRatioChange('EDUCATION', value)}
                        formatter={value => `${value}%`}
                        parser={value => value.replace('%', '')}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                
                {!isRatioValid() && (
                  <Alert
                    message="比例总和必须为100%"
                    type="warning"
                    showIcon
                    style={{ marginTop: '10px' }}
                  />
                )}
              </Form.Item>
            </Form>
          </Col>
          
          <Col span={12}>
            <div style={{ textAlign: 'center' }}>
              <h3>账户分配比例</h3>
              <div style={{ height: '300px' }}>
                <PieChart
                  data={generatePieData()}
                  label={({ dataEntry }) => `${dataEntry.title}: ${dataEntry.value}%`}
                  labelStyle={{
                    fontSize: '5px',
                    fontFamily: 'sans-serif',
                  }}
                  radius={42}
                  labelPosition={112}
                />
              </div>
            </div>
          </Col>
        </Row>
      </Card>

      <Card title="账户分配表">
        <Tabs defaultActiveKey="joint" onChange={setActiveTab}>
          <TabPane tab="夫妻共同账户" key="joint">
            <Table 
              columns={columns} 
              dataSource={generateAccountData('夫妻共同')} 
              pagination={false}
              summary={pageData => {
                let totalAmount = 0;
                pageData.forEach(({ amount }) => {
                  totalAmount += parseFloat(amount);
                });

                return (
                  <>
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0}>总计</Table.Summary.Cell>
                      <Table.Summary.Cell index={1}>100%</Table.Summary.Cell>
                      <Table.Summary.Cell index={2}>¥{totalAmount.toFixed(2)}</Table.Summary.Cell>
                      <Table.Summary.Cell index={3}></Table.Summary.Cell>
                    </Table.Summary.Row>
                  </>
                );
              }}
            />
          </TabPane>
          <TabPane tab="丈夫账户" key="husband">
            <Table 
              columns={columns} 
              dataSource={generateAccountData('丈夫')} 
              pagination={false}
              summary={pageData => {
                let totalAmount = 0;
                pageData.forEach(({ amount }) => {
                  totalAmount += parseFloat(amount);
                });

                return (
                  <>
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0}>总计</Table.Summary.Cell>
                      <Table.Summary.Cell index={1}>100%</Table.Summary.Cell>
                      <Table.Summary.Cell index={2}>¥{totalAmount.toFixed(2)}</Table.Summary.Cell>
                      <Table.Summary.Cell index={3}></Table.Summary.Cell>
                    </Table.Summary.Row>
                  </>
                );
              }}
            />
          </TabPane>
          <TabPane tab="妻子账户" key="wife">
            <Table 
              columns={columns} 
              dataSource={generateAccountData('妻子')} 
              pagination={false}
              summary={pageData => {
                let totalAmount = 0;
                pageData.forEach(({ amount }) => {
                  totalAmount += parseFloat(amount);
                });

                return (
                  <>
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0}>总计</Table.Summary.Cell>
                      <Table.Summary.Cell index={1}>100%</Table.Summary.Cell>
                      <Table.Summary.Cell index={2}>¥{totalAmount.toFixed(2)}</Table.Summary.Cell>
                      <Table.Summary.Cell index={3}></Table.Summary.Cell>
                    </Table.Summary.Row>
                  </>
                );
              }}
            />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default SixAccountsPlanner;