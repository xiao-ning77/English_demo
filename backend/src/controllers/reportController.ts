import { Request, Response } from 'express'

export const getPracticeReport = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        totalQuestions: 150,
        correctCount: 120,
        accuracy: 80,
        listeningStats: {
          total: 80,
          correct: 65,
          accuracy: 81.25
        },
        readingStats: {
          total: 70,
          correct: 55,
          accuracy: 78.57
        },
        weakAreas: ['对话理解题', '文本填空题'],
        recommendations: '建议加强对话理解练习，注意抓住对话主题和关键信息...'
      }
    })
  } catch (error) {
    throw error
  }
}

export const getHistoryRecords = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        records: [
          {
            id: 1,
            date: '2026-05-08',
            type: '听力练习',
            total: 20,
            correct: 16,
            accuracy: 80
          },
          {
            id: 2,
            date: '2026-05-07',
            type: '阅读练习',
            total: 15,
            correct: 12,
            accuracy: 80
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}

export const getErrorReview = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        errors: [
          {
            id: 1,
            questionType: '对话理解题',
            questionText: 'What does the man suggest?',
            userAnswer: 'A',
            correctAnswer: 'C',
            explanation: '男员工建议的是C选项的内容...'
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}
