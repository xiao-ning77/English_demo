import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/practice/listening',
    name: 'ListeningPractice',
    component: () => import('@/views/practice/ListeningPractice.vue'),
    meta: { title: '听力练习' }
  },
  {
    path: '/practice/reading',
    name: 'ReadingPractice',
    component: () => import('@/views/practice/ReadingPractice.vue'),
    meta: { title: '阅读练习' }
  },
  {
    path: '/exam/start',
    name: 'ExamStart',
    component: () => import('@/views/exam/ExamStart.vue'),
    meta: { title: '模拟考试' }
  },
  {
    path: '/exam/listening',
    name: 'ExamListening',
    component: () => import('@/views/exam/ExamListening.vue'),
    meta: { title: '听力考试' }
  },
  {
    path: '/exam/reading',
    name: 'ExamReading',
    component: () => import('@/views/exam/ExamReading.vue'),
    meta: { title: '阅读考试' }
  },
  {
    path: '/exam/result',
    name: 'ExamResult',
    component: () => import('@/views/exam/ExamResult.vue'),
    meta: { title: '考试结果' }
  },
  {
    path: '/skills/listening',
    name: 'ListeningSkills',
    component: () => import('@/views/skills/ListeningSkills.vue'),
    meta: { title: '听力技巧' }
  },
  {
    path: '/skills/reading',
    name: 'ReadingSkills',
    component: () => import('@/views/skills/ReadingSkills.vue'),
    meta: { title: '阅读技巧' }
  },
  {
    path: '/reports/practice',
    name: 'PracticeReport',
    component: () => import('@/views/reports/PracticeReport.vue'),
    meta: { title: '练习报告' }
  },
  {
    path: '/videos',
    name: 'VideoTraining',
    component: () => import('@/views/video/VideoTraining.vue'),
    meta: { title: '视频训练' }
  },
  {
    path: '/videos/:videoId',
    name: 'VideoPlay',
    component: () => import('@/views/video/VideoPlay.vue'),
    meta: { title: '视频播放' }
  },
  {
    path: '/settings/listening-preference',
    name: 'ListeningPreference',
    component: () => import('@/views/settings/ListeningPreference.vue'),
    meta: { title: '听力偏好设置' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  next()
})

export default router
