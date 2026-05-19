import axios from 'axios'
import dotenv from 'dotenv'
import { getImageUrl } from '../utils/imageService'

dotenv.config()

interface MaasResponse {
  data: any
}

class MaasService {
  private apiKey: string
  private apiUrl: string
  private modelId: string

  constructor() {
    this.apiKey = process.env.MAAS_API_KEY || ''
    this.apiUrl = process.env.MAAS_API_URL || ''
    this.modelId = process.env.MAAS_MODEL_ID || 'deepseek-v4-flash'
  }

  async generateListeningQuestion(params: {
    questionType: string
    difficulty: string
    count: number
  }): Promise<any> {
    const prompt = this.buildListeningPrompt(params)

    try {
      const response = await this.callMaasApi(prompt)
      return this.parseQuestionResponse(response, 'listening')
    } catch (error) {
      console.error('生成听力题目失败:', error)
      throw error
    }
  }

  async generateReadingQuestion(params: {
    questionType: string
    difficulty: string
    count: number
  }): Promise<any> {
    const prompt = this.buildReadingPrompt(params)

    try {
      const response = await this.callMaasApi(prompt)
      return this.parseQuestionResponse(response, 'reading')
    } catch (error) {
      console.error('生成阅读题目失败:', error)
      throw error
    }
  }

  async generateExplanation(question: string, correctAnswer: string): Promise<string> {
    const prompt = `请为以下托业题目生成详细解析：

题目：${question}
正确答案：${correctAnswer}

请用中文解释为什么这个答案是正确的，并提供相关语法或词汇知识点。`

    try {
      const response = await this.callMaasApi(prompt)
      return response.data.choices[0].message.content
    } catch (error) {
      console.error('生成解析失败:', error)
      return '解析生成失败，请稍后重试'
    }
  }

  async generatePersonalizedAdvice(userStats: {
    weakAreas: string[]
    correctRate: number
    practiceDays: number
  }): Promise<string> {
    const prompt = `基于用户的学习数据，请生成个性化学习建议：

薄弱题型：${userStats.weakAreas.join('、')}
总体正确率：${userStats.correctRate}%
练习天数：${userStats.practiceDays}天

请提供针对性的学习建议，包括如何提高薄弱题型、推荐的学习方法等。`

    try {
      const response = await this.callMaasApi(prompt)
      return response.data.choices[0].message.content
    } catch (error) {
      console.error('生成个性化建议失败:', error)
      return '建议生成失败，请稍后重试'
    }
  }

  private buildListeningPrompt(params: {
    questionType: string
    difficulty: string
    count: number
  }): string {
    const questionTypeMap: Record<string, string> = {
      PHOTO_DESCRIPTION: '照片描述题',
      QUESTION_RESPONSE: '问答对话题',
      CONVERSATION: '对话理解题',
      TALK: '独白理解题'
    }

    const isPhotoDescription = params.questionType === 'PHOTO_DESCRIPTION'
    
    let prompt = `请生成${params.count}道托业听力${questionTypeMap[params.questionType] || '题目'}，难度为${params.difficulty}。

要求：
1. 符合托业听力考试标准格式
2. 题目内容贴近商务场景（办公室、会议、商务沟通等）
3. 难度适中，符合${params.difficulty}水平
4. 提供4个选项，标记正确答案
`

    if (isPhotoDescription) {
      prompt += `5. 每题必须描述一张照片，照片内容要在商务场景中真实存在
6. 照片描述要详细，包含人物、动作、物品、场景等
7. 返回JSON格式：{
  "questions": [
    {
      "questionText": "What do you see in the photo?",
      "imageDescription": "详细描述照片内容（例如：一位女性在办公室里使用笔记本电脑工作，桌上有一杯咖啡和文件）",
      "options": ["A. A woman is making coffee", "B. A woman is working on a laptop", "C. A woman is talking on the phone", "D. A woman is reading a book"],
      "correctAnswer": "B",
      "explanation": "解析说明"
    }
  ]
}`
    } else {
      prompt += `5. 返回JSON格式：{
  "questions": [
    {
      "questionText": "题目文本",
      "options": ["A. 选项1", "B. 选项2", "C. 选项3", "D. 选项4"],
      "correctAnswer": "A",
      "explanation": "解析说明"
    }
  ]
}`
    }

    return prompt
  }

  private buildReadingPrompt(params: {
    questionType: string
    difficulty: string
    count: number
  }): string {
    const questionTypeMap: Record<string, string> = {
      SINGLE_BLANK: '单句填空题',
      TEXT_COMPLETION: '文本填空题',
      READING_COMPREHENSION: '阅读理解题'
    }

    return `请生成${params.count}道托业阅读${questionTypeMap[params.questionType] || '题目'}，难度为${params.difficulty}。

要求：
1. 符合托业阅读考试标准格式
2. 文章内容贴近商务场景（邮件、广告、公告、新闻等）
3. 难度适中，符合${params.difficulty}水平
4. 提供文章和多道题目
5. 返回JSON格式：{
  "passage": "文章内容",
  "questions": [
    {
      "questionText": "题目文本",
      "options": ["A. 选项1", "B. 选项2", "C. 选项3", "D. 选项4"],
      "correctAnswer": "A",
      "explanation": "解析说明"
    }
  ]
}`
  }

  private async callMaasApi(prompt: string): Promise<any> {
    const response = await axios.post(
      this.apiUrl,
      {
        model: this.modelId,
        messages: [
          {
            role: 'system',
            content: '你是一个托业考试题目生成专家，擅长生成高质量的托业听力和阅读题目。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        timeout: 60000
      }
    )

    return response.data
  }

  private parseQuestionResponse(response: any, type: string): any {
    try {
      const content = response.choices[0].message.content
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        
        if (parsed.questions && Array.isArray(parsed.questions)) {
          parsed.questions = parsed.questions.map((q: any) => {
            if (q.imageDescription && !q.imageUrl) {
              q.imageUrl = getImageUrl(q.imageDescription)
            }
            return q
          })
        }
        
        return parsed
      }
      throw new Error('无法解析题目JSON格式')
    } catch (error) {
      console.error('解析题目失败:', error)
      throw new Error('题目格式解析失败')
    }
  }
}

export default new MaasService()
