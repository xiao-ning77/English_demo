# 托业英语学习应用 - 启动指南

## ⚠️ 前提条件检查

检测到您的系统**未安装Node.js**。请先完成以下步骤：

## 📦 第一步：安装Node.js

### 方法1：官网下载（推荐）

1. 访问 Node.js 官网：https://nodejs.org/
2. 下载 **LTS版本**（长期支持版，推荐 18.x 或更高）
3. 运行安装程序，按照提示完成安装
4. 安装完成后，**重启终端或命令行窗口**

### 方法2：使用包管理器（Windows）

如果您有 Chocolatey：
```powershell
choco install nodejs-lts
```

如果您有 Scoop：
```powershell
scoop install nodejs-lts
```

## ✅ 第二步：验证安装

打开新的终端窗口，运行以下命令验证安装：

```bash
node --version
npm --version
```

应该看到类似输出：
```
v18.17.0  (或更高版本)
9.6.7     (或更高版本)
```

## 🚀 第三步：安装依赖

### 安装后端依赖
```bash
cd backend
npm install
```

### 安装前端依赖
```bash
cd frontend
npm install
```

## 🧪 第四步：测试华为云MaaS API（可选但推荐）

验证AI题目生成功能是否正常：

```bash
cd backend
npm run test:maas
```

如果测试成功，您将看到生成的听力题目和阅读题目。

## 🗄️ 第五步：配置数据库（可选）

如果需要数据持久化功能：

### 1. 安装MySQL
- 下载：https://dev.mysql.com/downloads/mysql/
- 安装MySQL 8.0或更高版本

### 2. 创建数据库
```sql
CREATE DATABASE toeic_learning CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. 配置数据库连接
编辑 `backend/.env` 文件：
```
DATABASE_URL="mysql://root:您的密码@localhost:3306/toeic_learning"
```

### 4. 运行数据库迁移
```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

## 🎯 第六步：启动应用

### 启动后端服务
打开一个终端窗口：
```bash
cd backend
npm run dev
```

后端将运行在 **http://localhost:8080**

您应该看到：
```
服务器运行在端口 8080
环境: development
```

### 启动前端服务
打开另一个终端窗口：
```bash
cd frontend
npm run dev
```

前端将运行在 **http://localhost:3000**

您应该看到：
```
VITE v5.0.10  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

## 🌐 第七步：打开浏览器

### 方法1：自动打开
前端启动后，Vite可能会自动打开浏览器。

### 方法2：手动打开
在浏览器地址栏输入：
```
http://localhost:3000
```

## 🎉 第八步：开始使用

应用启动后，您可以：

1. **听力练习**：点击"听力练习"开始答题
2. **阅读练习**：点击"阅读练习"提升阅读能力
3. **模拟考试**：体验完整托业考试
4. **视频训练**：观看英语视频片段
5. **技巧指导**：学习托业技巧
6. **练习报告**：查看学习统计

## 🔧 故障排除

### 问题1：端口被占用
如果端口3000或8080被占用，修改配置：

**前端**：编辑 `frontend/vite.config.ts`
```typescript
server: {
  port: 3001,  // 改为其他端口
  ...
}
```

**后端**：编辑 `backend/.env`
```
PORT=8081  # 改为其他端口
```

### 问题2：npm install失败
尝试清理缓存：
```bash
npm cache clean --force
npm install
```

### 问题3：数据库连接失败
- 确认MySQL服务已启动
- 检查`.env`中的数据库配置
- 确认数据库已创建

### 问题4：API调用失败
- 检查网络连接
- 确认华为云API密钥正确
- 查看后端控制台的错误日志

## 📝 快速启动脚本

我已为您准备了启动脚本，安装Node.js后可以直接运行：

**Windows启动脚本**：双击运行 `start-app.bat`

## 🎓 学习建议

应用启动后，建议按以下顺序使用：

1. **第一周**：使用"初级"难度，练习听力照片描述和阅读单句填空
2. **第二周**：尝试"中级"难度，开始模拟考试
3. **第三周**：观看视频训练，学习技巧指导
4. **第四周**：使用"高级"难度，完整模拟考试

## 📊 监控应用状态

### 后端API文档
访问：http://localhost:8080

### 数据库管理（如已配置）
```bash
cd backend
npm run prisma:studio
```
访问：http://localhost:5555

---

**安装完成后，运行以下命令一键启动：**

```bash
# Windows
start-app.bat

# 或手动启动
cd backend && npm run dev
# 新终端
cd frontend && npm run dev
```

祝您学习顺利！🎓
