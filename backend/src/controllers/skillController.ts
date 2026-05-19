import { Request, Response } from 'express'

export const getListeningSkills = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        skills: [
          {
            id: 1,
            name: '照片描述题技巧',
            description: '快速识别照片中的关键元素',
            tips: ['先观察照片主体', '注意人物动作和位置', '关注背景环境细节'],
            examples: 'Example: 照片中显示会议场景，注意人物互动...'
          },
          {
            id: 2,
            name: '问答对话题技巧',
            description: '预判问题类型和答案方向',
            tips: ['听清问题关键词', '预判可能的答案', '注意语气和语境'],
            examples: 'Example: Who/What/When/Where/Why问题...'
          },
          {
            id: 3,
            name: '对话理解题技巧',
            description: '把握对话核心信息和观点',
            tips: ['抓住对话主题', '注意人物关系', '识别关键转折'],
            examples: 'Example: 商务对话中的订单、价格、时间...'
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}

export const getReadingSkills = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        skills: [
          {
            id: 1,
            name: '单句填空题技巧',
            description: '快速识别语法结构和词性',
            tips: ['分析句子结构', '确定空格词性', '排除法选择'],
            examples: 'Example: 注意动词时态、名词单复数...'
          },
          {
            id: 2,
            name: '文本填空题技巧',
            description: '理解上下文逻辑关系',
            tips: ['通读全文', '理解逻辑关系', '利用上下文线索'],
            examples: 'Example: 商务邮件中的连接词、过渡句...'
          },
          {
            id: 3,
            name: '阅读理解题技巧',
            description: '快速定位关键信息',
            tips: ['先读题目', '关键词定位', '注意细节对应'],
            examples: 'Example: 广告、公告、新闻报道...'
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}
