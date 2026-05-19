import { Request, Response } from 'express'
import maasService from '../services/maasService'
import { AppError } from '../middlewares/errorMiddleware'

export const generateListeningQuestion = async (req: Request, res: Response) => {
  try {
    console.log('收到听力题目生成请求:', req.body)
    const { questionType, difficulty, count = 1 } = req.body

    if (!questionType || !difficulty) {
      throw new AppError('缺少必要参数', 400)
    }

    console.log('正在调用Maas服务生成题目...')
    const questions = await maasService.generateListeningQuestion({
      questionType,
      difficulty,
      count
    })
    
    console.log('题目生成成功:', JSON.stringify(questions, null, 2))

    res.json({
      success: true,
      data: questions
    })
  } catch (error) {
    console.error('生成听力题目失败:', error)
    throw error
  }
}

export const generateReadingQuestion = async (req: Request, res: Response) => {
  try {
    const { questionType, difficulty, count = 1 } = req.body

    if (!questionType || !difficulty) {
      throw new AppError('缺少必要参数', 400)
    }

    const questions = await maasService.generateReadingQuestion({
      questionType,
      difficulty,
      count
    })

    res.json({
      success: true,
      data: questions
    })
  } catch (error) {
    throw error
  }
}

export const submitAnswer = async (req: Request, res: Response) => {
  try {
    const { questionId, userAnswer, correctAnswer } = req.body

    const isCorrect = userAnswer === correctAnswer

    res.json({
      success: true,
      data: {
        isCorrect,
        userAnswer,
        correctAnswer
      }
    })
  } catch (error) {
    throw error
  }
}
