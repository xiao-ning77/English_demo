import { Request, Response } from 'express'

export const getVideoList = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        videos: [
          {
            id: 1,
            title: '商务会议场景对话',
            category: 'BUSINESS_SCENE',
            difficulty: 'INTERMEDIATE',
            duration: 180,
            thumbnailUrl: '/thumbnails/video1.jpg',
            description: '会议室中的项目讨论和决策场景'
          },
          {
            id: 2,
            title: '新闻报道：经济形势',
            category: 'NEWS_VIDEO',
            difficulty: 'ADVANCED',
            duration: 240,
            thumbnailUrl: '/thumbnails/video2.jpg',
            description: '英语新闻报道，关注经济和商业话题'
          },
          {
            id: 3,
            title: '电影片段：商务谈判',
            category: 'MOVIE_DIALOG',
            difficulty: 'PROFESSIONAL',
            duration: 150,
            thumbnailUrl: '/thumbnails/video3.jpg',
            description: '经典商务谈判电影片段'
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}

export const getVideoDetail = async (req: Request, res: Response) => {
  try {
    const { videoId } = req.params

    res.json({
      success: true,
      data: {
        id: videoId,
        title: '商务会议场景对话',
        videoUrl: '/videos/video1.mp4',
        subtitleUrl: '/subtitles/video1.vtt',
        duration: 180,
        questions: [
          {
            id: 1,
            questionText: 'What is the main topic of the meeting?',
            options: ['A. Budget planning', 'B. Project timeline', 'C. Team building', 'D. Marketing strategy'],
            correctAnswer: 'B'
          }
        ]
      }
    })
  } catch (error) {
    throw error
  }
}

export const submitVideoQuestion = async (req: Request, res: Response) => {
  try {
    const { videoId } = req.params
    const { questionId, userAnswer } = req.body

    res.json({
      success: true,
      data: {
        isCorrect: true,
        userAnswer,
        correctAnswer: 'B'
      }
    })
  } catch (error) {
    throw error
  }
}

export const saveVideoProgress = async (req: Request, res: Response) => {
  try {
    const { videoId } = req.params
    const { progress } = req.body

    res.json({
      success: true,
      message: '视频进度已保存'
    })
  } catch (error) {
    throw error
  }
}
