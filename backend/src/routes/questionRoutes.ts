import { Router } from 'express'
import { generateListeningQuestion, generateReadingQuestion, submitAnswer } from '../controllers/questionController'

const router = Router()

router.post('/listening', generateListeningQuestion)
router.post('/reading', generateReadingQuestion)
router.post('/submit', submitAnswer)

export default router
