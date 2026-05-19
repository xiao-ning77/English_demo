<template>
  <div class="reading-practice">
    <el-card>
      <template #header>
        <h2>阅读练习</h2>
      </template>
      
      <el-form :model="form" label-width="100px" v-if="!started">
        <el-form-item label="题型">
          <el-select v-model="form.questionType" placeholder="选择题型">
            <el-option label="单句填空题" value="SINGLE_BLANK" />
            <el-option label="文本填空题" value="TEXT_COMPLETION" />
            <el-option label="阅读理解题" value="READING_COMPREHENSION" />
          </el-select>
        </el-form-item>
        <el-form-item label="难度">
          <el-select v-model="form.difficulty" placeholder="选择难度">
            <el-option label="初级" value="beginner" />
            <el-option label="中级" value="intermediate" />
            <el-option label="高级" value="advanced" />
          </el-select>
        </el-form-item>
        <el-form-item label="题目数量">
          <el-input-number v-model="form.count" :min="1" :max="5" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="startPractice" :loading="loading">
            开始练习
          </el-button>
        </el-form-item>
      </el-form>

      <div v-else>
        <div v-if="currentQuestion">
          <el-card v-if="passage" class="passage-card">
            <div class="passage-text">{{ passage }}</div>
          </el-card>
          
          <h3>第 {{ currentIndex + 1 }} 题</h3>
          <p class="question-text">{{ currentQuestion.questionText }}</p>
          <el-radio-group v-model="userAnswer">
            <el-radio 
              v-for="(option, index) in currentQuestion.options" 
              :key="index" 
              :label="option.charAt(0)"
              style="display: block; margin: 10px 0;"
            >
              {{ option }}
            </el-radio>
          </el-radio-group>
          <div style="margin-top: 20px">
            <el-button 
              type="primary" 
              @click="submitAnswer" 
              :disabled="!userAnswer"
            >
              提交答案
            </el-button>
            <el-button @click="nextQuestion" v-if="showNext">
              下一题
            </el-button>
          </div>
          <el-alert 
            v-if="result" 
            :title="result.title" 
            :type="result.type" 
            style="margin-top: 20px"
          >
            <p>{{ result.explanation }}</p>
          </el-alert>
        </div>
        <div v-else>
          <el-result
            icon="success"
            title="练习完成！"
            :sub-title="`正确率：${correctCount}/${questions.length}`"
          >
            <template #extra>
              <el-button type="primary" @click="reset">重新练习</el-button>
            </template>
          </el-result>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { questionApi } from '@/api'
import { ElMessage } from 'element-plus'

const form = ref({
  questionType: 'SINGLE_BLANK',
  difficulty: 'beginner',
  count: 3
})

const loading = ref(false)
const started = ref(false)
const questions = ref<any[]>([])
const passage = ref('')
const currentIndex = ref(0)
const userAnswer = ref('')
const result = ref<any>(null)
const showNext = ref(false)
const correctCount = ref(0)

const currentQuestion = computed(() => questions.value[currentIndex.value])

const startPractice = async () => {
  loading.value = true
  try {
    const res = await questionApi.generateReading(form.value)
    const data = res.data.data
    passage.value = data.passage || ''
    questions.value = data.questions || []
    started.value = true
    currentIndex.value = 0
    correctCount.value = 0
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '生成题目失败')
  } finally {
    loading.value = false
  }
}

const submitAnswer = async () => {
  try {
    const res = await questionApi.submitAnswer({
      questionId: currentIndex.value,
      userAnswer: userAnswer.value,
      correctAnswer: currentQuestion.value.correctAnswer
    })
    
    const isCorrect = res.data.data.isCorrect
    if (isCorrect) {
      correctCount.value++
    }
    
    result.value = {
      title: isCorrect ? '回答正确！' : '回答错误',
      type: isCorrect ? 'success' : 'error',
      explanation: currentQuestion.value.explanation
    }
    showNext.value = true
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '提交失败')
  }
}

const nextQuestion = () => {
  currentIndex.value++
  userAnswer.value = ''
  result.value = null
  showNext.value = false
}

const reset = () => {
  started.value = false
  questions.value = []
  passage.value = ''
  currentIndex.value = 0
  userAnswer.value = ''
  result.value = null
  showNext.value = false
}
</script>

<style scoped>
.reading-practice {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.passage-card {
  margin-bottom: 20px;
  background: #f5f7fa;
}

.passage-text {
  line-height: 1.8;
  white-space: pre-wrap;
}

.question-text {
  font-size: 16px;
  margin: 20px 0;
  line-height: 1.6;
}
</style>
