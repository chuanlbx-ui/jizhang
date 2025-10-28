// 账户模型
import { AccountType, OwnerType } from './schema';

class Account {
  constructor(id, name, type, owner, initialBalance = 0) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.owner = owner;
    this.balance = initialBalance;
    this.transactions = [];
  }

  // 添加交易记录
  addTransaction(transaction) {
    this.transactions.push(transaction);
    
    // 更新余额
    if (transaction.type === 'INCOME') {
      this.balance += transaction.amount;
    } else if (transaction.type === 'EXPENSE') {
      this.balance -= transaction.amount;
    }
  }

  // 获取账户余额
  getBalance() {
    return this.balance;
  }

  // 获取交易历史
  getTransactions() {
    return this.transactions;
  }

  // 获取特定时间段的交易
  getTransactionsByDateRange(startDate, endDate) {
    return this.transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });
  }

  // 获取特定时间段的收入总额
  getIncomeByDateRange(startDate, endDate) {
    const transactions = this.getTransactionsByDateRange(startDate, endDate);
    return transactions
      .filter(transaction => transaction.type === 'INCOME')
      .reduce((total, transaction) => total + transaction.amount, 0);
  }

  // 获取特定时间段的支出总额
  getExpenseByDateRange(startDate, endDate) {
    const transactions = this.getTransactionsByDateRange(startDate, endDate);
    return transactions
      .filter(transaction => transaction.type === 'EXPENSE')
      .reduce((total, transaction) => total + transaction.amount, 0);
  }
}

export default Account;