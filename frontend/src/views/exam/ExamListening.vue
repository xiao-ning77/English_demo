<template>
  <div class="exam-listening">
    <el-card>
      <div class="exam-header">
        <h2>听力考试</h2>
        <el-statistic title="剩余时间" :value="remainingTime" format="mm:ss" />
      </div>
      
      <el-progress :percentage="progress" :format="() => `${currentIndex}/${totalQuestions}`" />
      
      <div style="margin-top: 20px">
        <h3>第 {{ currentIndex }} 题</h3>
        <p>题目内容示例：请听录音并选择正确答案</p>
        
        <el-radio-group v-model="userAnswer">
          <el-radio label="A" style="display: block; margin: 10px 0">A. 选项A</el-radio>
          <el-radio label="B" style="display: block; margin: 10px 0">B. 选项B</el-radio>
          <el-radio label="C" style="display: block; margin: 10px 0">C. 选项C</el-radio>
          <el-radio label="D" style="display: block; margin: 10px 0">D. 选项D</el-radio>
        </el-radio-group>
      </div>

      <div style="margin-top: 20px">
        <el-button @click="prevQuestion" :disabled="currentIndex === 1">上一题</el-button>
        <el-button type="primary" @click="nextQuestion">下一题</el-button>
        <el-button type="success" @click="finishListening">完成听力部分</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentIndex = ref(1)
const totalQuestions = ref(100)
const userAnswer = ref('')
const remainingTime = ref(45 * 60)
let timer: any = null

const progress = computed(() => (currentIndex.value / totalQuestions.value) * 100)

onMounted(() => {
  timer = setInterval(() => {
    if (remainingTime.value > 0) {
      remainingTime.value--
    }
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

const prevQuestion = () => {
  if (currentIndex.value > 1) {
    currentIndex.value--
  }
}

const nextQuestion = () => {
  if (currentIndex.value < totalQuestions.value) {
    currentIndex.value++
  }
}

const finishListening = () => {
  router.push('/exam/reading')
}
</script>

<style scoped>
.exam-listening {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.exam-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
</style>
