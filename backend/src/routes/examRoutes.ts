import { Router } from 'express'
import { startExam, saveProgress, submitExam, resumeExam } from '../controllers/examController'

const router = Router()

router.post('/start', startExam)
router.post('/save-progress', saveProgress)
router.post('/submit', submitExam)
router.get('/:examId/resume', resumeExam)

export default router
