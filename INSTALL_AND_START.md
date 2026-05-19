# 🚀 托业英语学习应用 - 安装与启动完整指南

## ❗ 重要提示

检测到您的系统**未安装Node.js**，这是运行应用的必要条件。

## 📥 第一步：安装Node.js（必需）

### Windows系统安装方法：

#### 方法A：官网下载（推荐）

1. **已为您打开Node.js下载页面**：https://nodejs.org/en/download/
2. 选择 **LTS版本**（长期支持版）- 推荐 18.x 或 20.x
3. 下载 Windows Installer (.msi)
4. 双击运行安装程序
5. 安装过程中保持默认选项即可
6. **安装完成后，关闭所有终端窗口并重新打开**

#### 方法B：使用Chocolatey包管理器

如果已安装Chocolatey，在管理员权限的PowerShell中运行：
```powershell
choco install nodejs-lts
```

#### 方法C：使用Scoop包管理器

如果已安装Scoop：
```powershell
scoop install nodejs-lts
```

### 验证安装

安装完成后，**打开新的终端窗口**，运行：
```bash
node --version
npm --version
```

应该看到类似输出：
```
v18.17.0  (或更高)
9.6.7     (或更高)
```

---

## 🚀 第二步：启动应用

### 方法1：一键启动（最简单）✨

安装Node.js后，**双击运行项目目录中的 `start-app.bat` 文件**

该脚本将自动：
- ✅ 检查Node.js安装
- ✅ 安装后端依赖
- ✅ 安装前端依赖
- ✅ 启动后端服务（端口8080）
- ✅ 启动前端服务（端口3000）
- ✅ 打开浏览器访问应用

### 方法2：命令行启动

打开第一个终端：
```bash
cd "D:/Second last/软工/Englishdemo/backend"
npm install
npm run dev
```

看到输出：
```
服务器运行在端口 8080
环境: development
```

打开第二个终端：
```bash
cd "D:/Second last/软工/Englishdemo/frontend"
npm install
npm run dev
```

看到输出：
```
VITE v5.0.10  ready in xxx ms
➜  Local:   http://localhost:3000/
```

### 方法3：PowerShell脚本

在项目根目录创建PowerShell脚本并运行：
```powershell
# 启动后端
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm install; npm run dev"

# 等待3秒
Start-Sleep -Seconds 3

# 启动前端
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm install; npm run dev"

# 等待5秒
Start-Sleep -Seconds 5

# 打开浏览器
Start-Process "http://localhost:3000"
```

---

## 🌐 第三步：访问应用

应用启动后，在浏览器中访问：

**前端界面**：http://localhost:3000  
**后端API**：http://localhost:8080

---

## ✅ 第四步：验证功能

### 测试华为云MaaS API

在backend目录下运行：
```bash
npm run test:maas
```

成功输出示例：
```
=== 华为云MaaS API配置测试 ===
✅ 听力题目生成成功！
✅ 阅读题目生成成功！
```

### 测试API端点

使用浏览器或Postman测试：
```
GET http://localhost:8080
返回: {"message":"托业英语学习应用API服务运行中"}
```

---

## 🔧 故障排除

### 问题1：'node' 不是内部或外部命令

**原因**：Node.js未安装或未添加到系统PATH

**解决**：
1. 确认已安装Node.js
2. 关闭所有终端窗口
3. 重新打开终端
4. 如果仍然不行，重启电脑

### 问题2：端口被占用

**错误信息**：`Port 3000 is already in use`

**解决**：
- 修改前端端口：编辑 `frontend/vite.config.ts`
  ```typescript
  server: {
    port: 3001,  // 改为其他端口
  }
  ```
- 修改后端端口：编辑 `backend/.env`
  ```
  PORT=8081
  ```

### 问题3：npm install失败

**错误信息**：网络超时或依赖下载失败

**解决**：
```bash
# 清理npm缓存
npm cache clean --force

# 使用国内镜像
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install
```

### 问题4：数据库连接失败

**错误信息**：`Can't connect to MySQL server`

**解决**：
应用可以在不连接数据库的情况下运行（使用内存数据）
如需数据库功能：
1. 安装MySQL 8.0
2. 创建数据库：`CREATE DATABASE toeic_learning;`
3. 配置 `backend/.env` 中的 `DATABASE_URL`

---

## 📊 项目结构

```
D:/Second last/软工/Englishdemo/
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── views/        # 页面组件
│   │   ├── components/   # 通用组件
│   │   ├── router/       # 路由配置
│   │   └── api/          # API请求
│   ├── package.json
│   └── vite.config.ts
│
├── backend/               # 后端项目
│   ├── src/
│   │   ├── controllers/  # 控制器
│   │   ├── services/     # 业务逻辑
│   │   └── routes/       # 路由定义
│   ├── prisma/           # 数据库模型
│   ├── package.json
│   └── .env              # 环境配置（已配置API密钥）
│
├── start-app.bat         # 一键启动脚本
├── STARTUP_GUIDE.md      # 启动指南
├── MAAS_CONFIG.md        # API配置说明
└── README.md             # 项目说明
```

---

## 🎓 使用建议

### 初次使用流程：

1. **听力练习**（建议每天20分钟）
   - 选择"初级"难度
   - 从"照片描述题"开始
   - 每题仔细听音频，不要着急

2. **阅读练习**（建议每天15分钟）
   - 选择"单句填空题"
   - 注意语法和词汇
   - 查看解析理解错误原因

3. **模拟考试**（每周1次）
   - 周末进行完整模拟
   - 严格计时
   - 分析错题

4. **技巧指导**（学习前阅读）
   - 了解托业考试技巧
   - 掌握解题思路

---

## 🎯 下一步行动

### 现在就完成：

1. ✅ **已打开Node.js下载页面** - 下载并安装
2. ⏳ 安装完成后运行 `start-app.bat`
3. ⏳ 浏览器自动打开应用
4. ⏳ 开始托业英语学习！

### 预计时间：

- Node.js安装：5分钟
- 依赖安装：3-5分钟
- 应用启动：1分钟
- **总计：约10分钟即可开始学习**

---

## 💡 提示

- 首次启动需要下载依赖，请耐心等待
- 保持网络畅通（需要连接华为云API）
- 不要关闭启动后的终端窗口
- 按 Ctrl+C 可停止服务

---

## 📞 需要帮助？

查看以下文档：
- `STARTUP_GUIDE.md` - 详细启动指南
- `MAAS_CONFIG.md` - API配置说明
- `README.md` - 项目完整说明
- `QUICKSTART.md` - 快速入门

**祝您学习顺利，托业考试成功！** 🎓✨
