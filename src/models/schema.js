// 数据模型定义

// 账户类型枚举
const AccountType = {
  NECESSARY: '必要开支账户',
  FINANCIAL_FREEDOM: '财务自由账户',
  LONG_TERM_SAVINGS: '长期储蓄账户',
  ENTERTAINMENT: '玩乐账户',
  CHARITY: '公益账户',
  EDUCATION: '教育账户'
};

// 账户分配比例
const AccountAllocationRatio = {
  NECESSARY: 0.5,           // 50%
  FINANCIAL_FREEDOM: 0.15,  // 15%
  LONG_TERM_SAVINGS: 0.1,   // 10%
  ENTERTAINMENT: 0.1,       // 10%
  CHARITY: 0.05,            // 5%
  EDUCATION: 0.1            // 10%
};

// 账户所有者类型
const OwnerType = {
  JOINT: '夫妻共同',
  HUSBAND: '丈夫',
  WIFE: '妻子'
};

// 交易类型
const TransactionType = {
  INCOME: '收入',
  EXPENSE: '支出',
  TRANSFER: '转账'
};

// 公司账目类型
const CompanyAccountType = {
  INCOME: '收入',
  EXPENSE: '支出',
  PROFIT: '利润'
};

// 导出模型
export {
  AccountType,
  AccountAllocationRatio,
  OwnerType,
  TransactionType,
  CompanyAccountType
};