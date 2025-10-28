import React, { useState } from 'react';
import { Card, Form, Input, Button, InputNumber, Select, Row, Col, Table, Alert, Divider } from 'antd';
import { AccountType, AccountAllocationRatio } from '../models/schema';

const { Option } = Select;

const SalaryAllocation = () => {
  const [form] = Form.useForm();
  const [allocations, setAllocations] = useState([]);
  const [totalSalary, setTotalSalary] = useState(0);

  // 处理表单提交
  const handleSubmit = (values) => {
    const { salary, owner, customRatios } = values;
    const useCustomRatios = values.useCustomRatios === 'yes';
    
    // 使用默认比例或自定义比例
    const ratios = useCustomRatios ? {
      NECESSARY: values.necessaryRatio || 50,
      FINANCIAL_FREEDOM: values.financialFreedomRatio || 15,
      LONG_TERM_SAVINGS: values.longTermSavingsRatio || 10,
      ENTERTAINMENT: values.entertainmentRatio || 10,
      CHARITY: values.charityRatio || 5,
      EDUCATION: values.educationRatio || 10
    } : {
      NECESSARY: 50,
      FINANCIAL_FREEDOM: 15,
      LONG_TERM_SAVINGS: 10,
      ENTERTAINMENT: 10,
      CHARITY: 5,
      EDUCATION: 10
    };
    
    // 计算分配金额
    const newAllocations = [
      {
        key: '1',
        accountType: AccountType.NECESSARY,
        ratio: ratios.NECESSARY,
        amount: (salary * ratios.NECESSARY / 100).toFixed(2),
        owner: owner
      },
      {
        key: '2',
        accountType: AccountType.FINANCIAL_FREEDOM,
        ratio: ratios.FINANCIAL_FREEDOM,
        amount: (salary * ratios.FINANCIAL_FREEDOM / 100).toFixed(2),
        owner: owner
      },
      {
        key: '3',
        accountType: AccountType.LONG_TERM_SAVINGS,
        ratio: ratios.LONG_TERM_SAVINGS,
        amount: (salary * ratios.LONG_TERM_SAVINGS / 100).toFixed(2),
        owner: owner
      },
      {
        key: '4',
        accountType: AccountType.ENTERTAINMENT,
        ratio: ratios.ENTERTAINMENT,
        amount: (salary * ratios.ENTERTAINMENT / 100).toFixed(2),
        owner: owner
      },
      {
        key: '5',
        accountType: AccountType.CHARITY,
        ratio: ratios.CHARITY,
        amount: (salary * ratios.CHARITY / 100).toFixed(2),
        owner: owner
      },
      {
        key: '6',
        accountType: AccountType.EDUCATION,
        ratio: ratios.EDUCATION,
        amount: (salary * ratios.EDUCATION / 100).toFixed(2),
        owner: owner
      }
    ];
    
    setAllocations(newAllocations);
    setTotalSalary(salary);
  };

  // 检查比例总和是否为100%
  const checkRatioSum = (_, value) => {
    if (form.getFieldValue('useCustomRatios') !== 'yes') {
      return Promise.resolve();
    }
    
    const necessaryRatio = form.getFieldValue('necessaryRatio') || 0;
    const financialFreedomRatio = form.getFieldValue('financialFreedomRatio') || 0;
    const longTermSavingsRatio = form.getFieldValue('longTermSavingsRatio') || 0;
    const entertainmentRatio = form.getFieldValue('entertainmentRatio') || 0;
    const charityRatio = form.getFieldValue('charityRatio') || 0;
    const educationRatio = form.getFieldValue('educationRatio') || 0;
    
    const sum = necessaryRatio + financialFreedomRatio + longTermSavingsRatio + 
                entertainmentRatio + charityRatio + educationRatio;
    
    if (sum !== 100) {
      return Promise.reject('所有比例之和必须为100%');
    }
    
    return Promise.resolve();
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

  return (
    <div>
      <h1>工资分配</h1>
      
      <Card title="工资分配计算器" style={{ marginBottom: '20px' }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            useCustomRatios: 'no',
            owner: '夫妻共同',
            necessaryRatio: 50,
            financialFreedomRatio: 15,
            longTermSavingsRatio: 10,
            entertainmentRatio: 10,
            charityRatio: 5,
            educationRatio: 10
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="salary"
                label="工资金额"
                rules={[{ required: true, message: '请输入工资金额' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  min={0}
                  formatter={value => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\¥\s?|(,*)/g, '')}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="owner"
                label="所有者"
                rules={[{ required: true, message: '请选择所有者' }]}
              >
                <Select>
                  <Option value="夫妻共同">夫妻共同</Option>
                  <Option value="丈夫">丈夫</Option>
                  <Option value="妻子">妻子</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            name="useCustomRatios"
            label="使用自定义比例"
          >
            <Select>
              <Option value="no">使用默认比例</Option>
              <Option value="yes">使用自定义比例</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => prevValues.useCustomRatios !== currentValues.useCustomRatios}
          >
            {({ getFieldValue }) => 
              getFieldValue('useCustomRatios') === 'yes' ? (
                <div>
                  <Divider orientation="left">自定义分配比例</Divider>
                  <Alert
                    message="所有比例之和必须为100%"
                    type="info"
                    showIcon
                    style={{ marginBottom: '20px' }}
                  />
                  <Row gutter={[16, 16]}>
                    <Col span={8}>
                      <Form.Item
                        name="necessaryRatio"
                        label="必要开支账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="financialFreedomRatio"
                        label="财务自由账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="longTermSavingsRatio"
                        label="长期储蓄账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="entertainmentRatio"
                        label="玩乐账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="charityRatio"
                        label="公益账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="educationRatio"
                        label="教育账户比例"
                        rules={[
                          { required: true, message: '请输入比例' },
                          { validator: checkRatioSum }
                        ]}
                      >
                        <InputNumber
                          min={0}
                          max={100}
                          formatter={value => `${value}%`}
                          parser={value => value.replace('%', '')}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </div>
              ) : null
            }
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" htmlType="submit">
              计算分配
            </Button>
          </Form.Item>
        </Form>
      </Card>
      
      {allocations.length > 0 && (
        <Card title={`工资分配结果 (总工资: ¥${totalSalary})`}>
          <Table 
            columns={columns} 
            dataSource={allocations} 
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
        </Card>
      )}
    </div>
  );
};

export default SalaryAllocation;