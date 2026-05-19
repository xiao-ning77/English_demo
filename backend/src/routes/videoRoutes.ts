import { Router } from 'express'
import { getVideoList, getVideoDetail, submitVideoQuestion, saveVideoProgress } from '../controllers/videoController'

const router = Router()

router.get('/', getVideoList)
router.get('/:videoId', getVideoDetail)
router.post('/:videoId/questions/submit', submitVideoQuestion)
router.post('/:videoId/progress', saveVideoProgress)

export default router
