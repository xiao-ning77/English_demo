import { Router } from 'express'
import { getPracticeReport, getHistoryRecords, getErrorReview } from '../controllers/reportController'

const router = Router()

router.get('/practice', getPracticeReport)
router.get('/history', getHistoryRecords)
router.get('/errors', getErrorReview)

export default router
