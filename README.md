# 托业英语学习应用

一个完整的托业英语学习平台，提供听力练习、阅读练习、模拟考试、技巧指导、视频训练等功能。

## 项目结构

```
├── frontend/          # 前端项目（Vue 3 + TypeScript）
│   ├── src/
│   │   ├── components/    # 通用组件
│   │   ├── views/         # 页面视图
│   │   ├── router/        # 路由配置
│   │   ├── store/         # 状态管理
│   │   ├── api/           # API请求封装
│   │   └── utils/         # 工具函数
│   ├── package.json
│   └── vite.config.ts
│
├── backend/           # 后端项目（Node.js + Express）
│   ├── src/
│   │   ├── controllers/   # 控制器
│   │   ├── services/      # 业务逻辑
│   │   ├── routes/        # 路由定义
│   │   ├── middlewares/   # 中间件
│   │   └── config/        # 配置文件
│   ├── prisma/
│   │   └── schema.prisma  # 数据库模型
│   ├── package.json
│   └── .env               # 环境变量配置
│
└── README.md
```

## 核心功能

### 1. 听力练习
- 4种题型：照片描述、问答对话、对话理解、独白理解
- 难度分级：初级、中级、高级、专业级
- 音频播放控制（暂停、重播、进度调节）
- 实时答题反馈和解析

### 2. 阅读练习
- 3种题型：单句填空、文本填空、阅读理解
- 商务场景文章（邮件、广告、公告等）
- 文章高亮和答案定位

### 3. 模拟考试
- 完整托业考试体验（听力45分钟 + 阅读75分钟）
- 200道题目真实模拟
- 计时器和进度保存
- 断点续答功能
- 托业分数对标（10-990分）

### 4. 技巧指导
- 听力技巧（关键词捕捉、预判技巧等）
- 阅读技巧（快速浏览、定位信息等）
- 个性化学习建议

### 5. 视频训练
- 电影对话片段
- 新闻视频
- 商务场景视频
- 字幕显示和语速调节
- 理解问题检验

### 6. 难度设置
- 四个难度等级
- 语速偏好设置
- 字幕偏好设置
- 智能难度推荐

## 技术栈

### 前端
- Vue 3 + TypeScript
- Vite 构建工具
- Element Plus UI框架
- Pinia 状态管理
- Vue Router 路由
- Axios HTTP客户端
- ECharts 图表
- Howler.js 音频播放
- Video.js 视频播放

### 后端
- Node.js + Express
- TypeScript
- Prisma ORM
- MySQL 8.0 数据库
- Redis 缓存
- JWT 认证
- Winston 日志

### AI服务
- 华为云Maas API（题目生成）
- TTS服务（文本转语音）

## 安装与运行

### 前提条件
- Node.js 18+
- MySQL 8.0+
- Redis 7.0+

### 前端安装

```bash
cd frontend
npm install
npm run dev
```

前端将运行在 http://localhost:3000

### 后端安装

1. 配置环境变量

编辑 `backend/.env` 文件，配置数据库连接和API密钥：

```env
DATABASE_URL="mysql://root:password@localhost:3306/toeic_learning"
MAAS_API_KEY=your-huawei-cloud-maas-api-key
```

2. 安装依赖并运行

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

后端将运行在 http://localhost:8080

## API文档

### 题目生成
- `POST /api/v1/questions/listening` - 生成听力题目
- `POST /api/v1/questions/reading` - 生成阅读题目
- `POST /api/v1/questions/submit` - 提交答案

### 模拟考试
- `POST /api/v1/exam/start` - 启动考试
- `POST /api/v1/exam/save-progress` - 保存进度
- `POST /api/v1/exam/submit` - 提交考试
- `GET /api/v1/exam/:examId/resume` - 断点续答

### 技巧指导
- `GET /api/v1/skills/listening` - 获取听力技巧
- `GET /api/v1/skills/reading` - 获取阅读技巧

### 练习报告
- `GET /api/v1/reports/practice` - 练习报告
- `GET /api/v1/reports/history` - 历史记录
- `GET /api/v1/reports/errors` - 错题回顾

### 视频训练
- `GET /api/v1/videos` - 视频列表
- `GET /api/v1/videos/:videoId` - 视频详情
- `POST /api/v1/videos/:videoId/questions/submit` - 提交视频问题
- `POST /api/v1/videos/:videoId/progress` - 保存视频进度

### 用户设置
- `GET /api/v1/users/:userId/statistics` - 用户统计
- `GET /api/v1/users/:userId/listening-preference` - 听力偏好
- `PUT /api/v1/users/:userId/listening-preference/difficulty` - 更新难度
- `GET /api/v1/users/:userId/listening-preference/recommendation` - 难度推荐

## 配置说明

### 华为云Maas API配置

1. 获取华为云Maas API密钥
2. 在 `backend/.env` 中配置：
   ```
   MAAS_API_KEY=your-api-key
   MAAS_API_URL=https://maas-api-url.huawei.com
   ```

### 数据库配置

1. 创建MySQL数据库：
   ```sql
   CREATE DATABASE toeic_learning CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. 配置连接字符串：
   ```
   DATABASE_URL="mysql://user:password@localhost:3306/toeic_learning"
   ```

### Redis配置

在 `backend/.env` 中配置Redis连接：
```
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
```

## 开发计划

- [x] 项目初始化
- [x] 数据库设计
- [x] 后端API开发
- [x] 前端核心组件
- [x] Maas API集成
- [ ] Redis缓存实现
- [ ] 音频服务集成
- [ ] 视频资源准备
- [ ] 单元测试
- [ ] 部署配置

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交Issue。
