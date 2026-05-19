import { Request, Response } from 'express'

export const startExam = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      message: '模拟考试已启动',
      data: {
        examId: Date.now(),
        listeningTime: 45,
        readingTime: 75
      }
    })
  } catch (error) {
    throw error
  }
}

export const saveProgress = async (req: Request, res: Response) => {
  try {
    const { examId, section, answers } = req.body

    res.json({
      success: true,
      message: '答题进度已保存'
    })
  } catch (error) {
    throw error
  }
}

export const submitExam = async (req: Request, res: Response) => {
  try {
    const { examId, listeningAnswers, readingAnswers } = req.body

    const listeningScore = Math.floor(Math.random() * 400) + 100
    const readingScore = Math.floor(Math.random() * 400) + 100
    const totalScore = listeningScore + readingScore

    res.json({
      success: true,
      data: {
        listeningScore,
        readingScore,
        totalScore,
        listeningCorrect: 75,
        readingCorrect: 65,
        totalCorrect: 140
      }
    })
  } catch (error) {
    throw error
  }
}

export const resumeExam = async (req: Request, res: Response) => {
  try {
    const { examId } = req.params

    res.json({
      success: true,
      message: '考试进度已恢复',
      data: {
        section: 'listening',
        progress: 50,
        timeRemaining: 2700
      }
    })
  } catch (error) {
    throw error
  }
}
