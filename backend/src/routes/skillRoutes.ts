import { Router } from 'express'
import { getListeningSkills, getReadingSkills } from '../controllers/skillController'

const router = Router()

router.get('/listening', getListeningSkills)
router.get('/reading', getReadingSkills)

export default router
