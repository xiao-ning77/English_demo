<template>
  <div class="exam-start">
    <el-card>
      <template #header>
        <h2>模拟考试</h2>
      </template>
      
      <el-alert type="info" :closable="false" style="margin-bottom: 20px">
        <p>托业考试包含听力（45分钟）和阅读（75分钟）两部分，共200题</p>
      </el-alert>

      <el-descriptions :column="2" border>
        <el-descriptions-item label="听力部分">45分钟 / 100题</el-descriptions-item>
        <el-descriptions-item label="阅读部分">75分钟 / 100题</el-descriptions-item>
        <el-descriptions-item label="总分范围">10-990分</el-descriptions-item>
        <el-descriptions-item label="建议时间">完整模拟约2小时</el-descriptions-item>
      </el-descriptions>

      <div style="margin-top: 30px; text-align: center">
        <el-button type="primary" size="large" @click="startExam" :loading="loading">
          开始模拟考试
        </el-button>
        <el-button size="large" @click="resumeExam" v-if="hasProgress">
          继续上次考试
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { examApi } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loading = ref(false)
const hasProgress = ref(false)

onMounted(() => {
  const progress = localStorage.getItem('examProgress')
  hasProgress.value = !!progress
})

const startExam = async () => {
  loading.value = true
  try {
    const res = await examApi.start({ type: 'full' })
    localStorage.setItem('examId', res.data.data.examId)
    router.push('/exam/listening')
  } catch (error: any) {
    ElMessage.error('启动考试失败')
  } finally {
    loading.value = false
  }
}

const resumeExam = () => {
  router.push('/exam/listening')
}
</script>

<style scoped>
.exam-start {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>
