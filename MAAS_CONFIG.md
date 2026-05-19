# 华为云MaaS API配置完成

## ✅ 配置信息已更新

您的华为云MaaS API参数已成功配置到项目中：

### 配置详情

**API URL**: `https://api.modelarts-maas.com/v2/chat/completions`

**Model ID**: `deepseek-v4-flash`

**API Key**: `geMtsl6tuNcr-jOBMObteYpjNkoNeqjudgB-mw2uep3iaHxAm-mm_VXxgzTgUVVT3cgawjOoI4KUkr-UeIejXA`

### 配置文件位置

- 环境变量配置：`backend/.env`
- 服务实现：`backend/src/services/maasService.ts`

### 已更新的代码

1. ✅ `.env` 文件中添加了API密钥、URL和模型ID
2. ✅ `maasService.ts` 中使用正确的模型ID `deepseek-v4-flash`
3. ✅ 创建了API测试脚本 `testMaas.ts`
4. ✅ 添加了测试命令 `npm run test:maas`

## 🧪 验证API配置

安装依赖后，您可以运行以下命令测试API是否正常工作：

```bash
cd backend
npm install
npm run test:maas
```

测试脚本将会：
1. 生成1道听力题目（照片描述题，中级难度）
2. 生成1道阅读题目（单句填空题，中级难度）
3. 显示生成的题目内容
4. 验证API调用是否成功

## 📝 使用说明

### 通过API生成题目

启动后端服务后，您可以通过以下API端点生成题目：

**生成听力题目**
```bash
POST http://localhost:8080/api/v1/questions/listening

Body:
{
  "questionType": "PHOTO_DESCRIPTION",
  "difficulty": "INTERMEDIATE",
  "count": 1
}
```

**生成阅读题目**
```bash
POST http://localhost:8080/api/v1/questions/reading

Body:
{
  "questionType": "SINGLE_BLANK",
  "difficulty": "INTERMEDIATE",
  "count": 1
}
```

### 支持的题目类型

**听力题型**：
- `PHOTO_DESCRIPTION` - 照片描述题
- `QUESTION_RESPONSE` - 问答对话题
- `CONVERSATION` - 对话理解题
- `TALK` - 独白理解题

**阅读题型**：
- `SINGLE_BLANK` - 单句填空题
- `TEXT_COMPLETION` - 文本填空题
- `READING_COMPREHENSION` - 阅读理解题

### 难度等级

- `BEGINNER` - 初级
- `INTERMEDIATE` - 中级
- `ADVANCED` - 高级
- `PROFESSIONAL` - 专业级

## ⚠️ 注意事项

1. **API密钥安全**：请勿将包含API密钥的 `.env` 文件提交到Git仓库
2. **网络连接**：确保服务器可以访问华为云API
3. **API额度**：注意监控API调用次数和费用
4. **超时设置**：默认超时时间为30秒，可根据需要调整

## 🚀 下一步

1. 安装Node.js依赖：`cd backend && npm install`
2. 测试API配置：`npm run test:maas`
3. 配置数据库（如需持久化）
4. 启动后端服务：`npm run dev`
5. 启动前端服务：`cd ../frontend && npm install && npm run dev`

配置已完成，您可以开始使用托业英语学习应用了！
