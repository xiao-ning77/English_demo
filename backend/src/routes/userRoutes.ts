import { Router } from 'express'
import { getUserStatistics, getListeningPreference, updateDifficulty, getRecommendation, updatePlaybackRate } from '../controllers/userController'

const router = Router()

router.get('/:userId/statistics', getUserStatistics)
router.get('/:userId/listening-preference', getListeningPreference)
router.put('/:userId/listening-preference/difficulty', updateDifficulty)
router.get('/:userId/listening-preference/recommendation', getRecommendation)
router.put('/:userId/listening-preference/playback-rate', updatePlaybackRate)

export default router
