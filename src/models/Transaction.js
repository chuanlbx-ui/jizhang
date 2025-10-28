// 交易记录模型
import { TransactionType } from './schema';

class Transaction {
  constructor(id, accountId, type, amount, date, description, category) {
    this.id = id;
    this.accountId = accountId;
    this.type = type;
    this.amount = amount;
    this.date = date;
    this.description = description;
    this.category = category;
  }

  // 获取交易类型
  getType() {
    return this.type;
  }

  // 获取交易金额
  getAmount() {
    return this.amount;
  }

  // 获取交易日期
  getDate() {
    return this.date;
  }

  // 获取交易描述
  getDescription() {
    return this.description;
  }

  // 获取交易分类
  getCategory() {
    return this.category;
  }
}

export default Transaction;