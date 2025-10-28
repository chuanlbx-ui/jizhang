# 快速部署指南

## 准备工作已完成 ✅

我已经为您的项目创建了以下配置文件：
- `vercel.json` - Vercel 部署配置
- `DEPLOYMENT.md` - 详细部署指南
- `.gitignore` - Git 忽略文件
- `.env.example` - 环境变量示例

## 接下来的步骤：

### 1. 设置 MongoDB Atlas
1. 访问 https://www.mongodb.com/cloud/atlas
2. 注册并创建免费集群
3. 创建数据库用户和网络访问权限
4. 获取连接字符串

### 2. 推送代码到 GitHub
```bash
git init
git add .
git commit -m "Initial commit with deployment config"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 3. 部署到 Vercel
1. 访问 https://vercel.com
2. 连接 GitHub 账号
3. 导入项目仓库
4. 在 Vercel 项目设置中添加环境变量：
   - `MONGODB_URI`: 您的 MongoDB Atlas 连接字符串
   - `JWT_SECRET`: 随机生成的强密码
   - `REACT_APP_API_URL`: 留空（Vercel 会自动处理）

### 4. 完成部署
- Vercel 会自动构建和部署您的应用
- 前端和后端会部署在同一个域名下
- 您将获得一个 `.vercel.app` 域名

## 注意事项
- 确保 MongoDB Atlas 允许所有 IP 访问（0.0.0.0/0）
- 使用强密码作为 JWT_SECRET
- 部署完成后测试所有功能

## 需要帮助？
如果遇到问题，请查看 `DEPLOYMENT.md` 文件中的详细说明。