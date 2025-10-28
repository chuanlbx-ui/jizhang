import React, { useEffect, useMemo } from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { useAppContext } from '../context/AppContext';
import moment from 'moment';

// 注册ChartJS组件
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
  const { state, dispatch } = useAppContext();

  // 模拟从API加载数据
  useEffect(() => {
    if (state.accounts.length === 0) {
        // 在实际应用中，这里会调用API
        // 此处我们模拟一些初始数据
        dispatch({ type: 'ADD_ACCOUNT', payload: { id: 1, name: '招商银行', balance: 50000 } });
        dispatch({ type: 'ADD_TRANSACTION', payload: { id: 1, accountId: 1, type: 'INCOME', amount: 20000, date: '2023-06-01', description: '工资', accountType: 'FINANCIAL_FREEDOM' } });
        dispatch({ type: 'ADD_TRANSACTION', payload: { id: 2, accountId: 1, type: 'EXPENSE', amount: 13000, date: '2023-06-05', description: '房租', accountType: 'NECESSARY_EXPENSE' } });
    }
  }, [dispatch, state.accounts.length]);

  const { transactions } = state;

  const monthlyIncome = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpense = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyBalance = monthlyIncome - monthlyExpense;

  const totalAssets = state.accounts.reduce((sum, a) => sum + a.balance, 0);

  // 账户分配饼图数据
  const pieData = useMemo(() => {
    const expenseByCategory = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, t) => {
        if (!acc[t.accountType]) {
          acc[t.accountType] = 0;
        }
        acc[t.accountType] += t.amount;
        return acc;
      }, {});

    const labels = Object.keys(expenseByCategory);
    const data = Object.values(expenseByCategory);

    return {
      labels,
      datasets: [
        {
          label: '账户分配',
          data,
          backgroundColor: [
            'rgba(255, 99, 132, 0.5)',
            'rgba(54, 162, 235, 0.5)',
            'rgba(255, 206, 86, 0.5)',
            'rgba(75, 192, 192, 0.5)',
            'rgba(153, 102, 255, 0.5)',
            'rgba(255, 159, 64, 0.5)',
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)',
          ],
          borderWidth: 1,
        },
      ],
    };
  }, [transactions]);

  // 收支趋势条形图数据
  const barData = useMemo(() => {
    const monthlyData = transactions.reduce((acc, t) => {
      const month = moment(t.date).format('YYYY-MM');
      if (!acc[month]) {
        acc[month] = { income: 0, expense: 0 };
      }
      if (t.type === 'INCOME') {
        acc[month].income += t.amount;
      } else {
        acc[month].expense += t.amount;
      }
      return acc;
    }, {});

    const labels = Object.keys(monthlyData).sort();
    const incomeData = labels.map(month => monthlyData[month].income);
    const expenseData = labels.map(month => monthlyData[month].expense);

    return {
      labels,
      datasets: [
        {
          label: '收入',
          data: incomeData,
          backgroundColor: 'rgba(54, 162, 235, 0.5)',
        },
        {
          label: '支出',
          data: expenseData,
          backgroundColor: 'rgba(255, 99, 132, 0.5)',
        },
      ],
    };
  }, [transactions]);

  return (
    <div>
      <h1>财务仪表盘</h1>
      
      <Row gutter={16} style={{ marginBottom: '20px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="本月收入"
              value={monthlyIncome}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix="¥"
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="本月支出"
              value={monthlyExpense}
              precision={2}
              valueStyle={{ color: '#cf1322' }}
              prefix="¥"
              suffix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="本月结余"
              value={monthlyBalance}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix="¥"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总资产"
              value={totalAssets}
              precision={2}
              valueStyle={{ color: '#1890ff' }}
              prefix="¥"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="六个账户分配比例">
            <Pie data={pieData} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="收支趋势">
            <Bar 
              data={barData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                  title: {
                    display: true,
                    text: '月度收支情况'
                  }
                }
              }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;