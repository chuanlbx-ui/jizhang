# 记账应用云端部署指南

## 1. 设置 MongoDB Atlas 云数据库

### 步骤：
1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 注册账号并创建免费集群
3. 在 "Database Access" 中创建数据库用户
4. 在 "Network Access" 中添加 IP 地址（选择 "Allow access from anywhere" 用于部署）
5. 获取连接字符串，格式如下：
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<database_name>?retryWrites=true&w=majority
   ```

## 2. 准备代码仓库

### 创建 GitHub 仓库：
1. 在 GitHub 创建新仓库
2. 将本地代码推送到 GitHub：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

## 3. 部署到 Vercel

### 后端部署：
1. 访问 [Vercel](https://vercel.com)
2. 连接 GitHub 账号
3. 导入项目仓库
4. 设置环境变量：
   - `MONGODB_URI`: MongoDB Atlas 连接字符串
   - `JWT_SECRET`: JWT 密钥
5. 部署完成后获取 API 域名

### 前端部署：
1. 更新前端 API 基础 URL 为 Vercel 后端域名
2. 重新部署前端应用

## 4. 环境变量配置

在 Vercel 项目设置中添加以下环境变量：
- `MONGODB_URI`: 您的 MongoDB Atlas 连接字符串
- `JWT_SECRET`: 用于 JWT 签名的密钥（建议使用随机生成的长字符串）

## 5. 测试部署

部署完成后，测试以下功能：
- 用户注册
- 用户登录
- 添加账户和交易
- 数据持久化

## 注意事项

1. 确保 MongoDB Atlas 的网络访问设置允许 Vercel 的 IP 访问
2. 生产环境中使用强密码和安全的 JWT 密钥
3. 定期备份数据库数据