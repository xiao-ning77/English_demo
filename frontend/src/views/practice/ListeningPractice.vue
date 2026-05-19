<template>
  <div class="listening-practice">
    <el-card>
      <template #header>
        <h2>听力练习</h2>
      </template>
      
      <el-form :model="form" label-width="100px" v-if="!started">
        <el-form-item label="题型">
          <el-select v-model="form.questionType" placeholder="选择题型">
            <el-option label="照片描述题" value="PHOTO_DESCRIPTION" />
            <el-option label="问答对话题" value="QUESTION_RESPONSE" />
            <el-option label="对话理解题" value="CONVERSATION" />
            <el-option label="独白理解题" value="TALK" />
          </el-select>
        </el-form-item>
        <el-form-item label="难度">
          <el-select v-model="form.difficulty" placeholder="选择难度">
            <el-option label="初级" value="beginner" />
            <el-option label="中级" value="intermediate" />
            <el-option label="高级" value="advanced" />
            <el-option label="专业级" value="expert" />
          </el-select>
        </el-form-item>
        <el-form-item label="题目数量">
          <el-input-number v-model="form.count" :min="1" :max="10" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="startPractice" :loading="loading">
            开始练习
          </el-button>
        </el-form-item>
      </el-form>

      <div v-else>
        <div v-if="currentQuestion">
          <h3>第 {{ currentIndex + 1 }} 题</h3>
          
          <el-image 
            v-if="currentQuestion.imageUrl" 
            :src="currentQuestion.imageUrl" 
            fit="contain"
            style="width: 100%; max-width: 500px; margin: 20px 0"
          >
            <template #error>
              <div class="image-placeholder">
                <el-icon><Picture /></el-icon>
                <p>{{ currentQuestion.imageDescription || '图片加载中...' }}</p>
              </div>
            </template>
          </el-image>
          
          <p class="question-text">{{ currentQuestion.questionText }}</p>
          
          <el-alert type="info" :closable="false" style="margin: 20px 0" v-if="!hasSubmitted">
            <el-icon><Headset /></el-icon>
            <span style="margin-left: 10px">请听语音播报选项内容，然后选择答案</span>
          </el-alert>
          
          <div style="margin: 20px 0" v-if="!hasSubmitted">
            <el-button 
              type="primary" 
              @click="playOptions" 
              :loading="isPlaying"
              :disabled="isPlaying"
            >
              <el-icon><VideoPlay /></el-icon>
              {{ isPlaying ? '正在播放...' : '播放选项' }}
            </el-button>
            <el-button @click="stopPlaying" v-if="isPlaying">
              <el-icon><VideoPause /></el-icon>
              停止播放
            </el-button>
          </div>
          
          <el-radio-group v-model="userAnswer" style="margin: 20px 0">
            <el-radio 
              v-for="(option, index) in currentQuestion.options" 
              :key="index" 
              :label="option.charAt(0)"
              style="display: block; margin: 10px 0;"
            >
              <span v-if="hasSubmitted">{{ option }}</span>
              <span v-else style="color: #909399">{{ option.charAt(0) }}. (请听语音选择)</span>
            </el-radio>
          </el-radio-group>
          
          <div style="margin-top: 20px">
            <el-button 
              type="primary" 
              @click="submitAnswer" 
              :disabled="!userAnswer"
              v-if="!hasSubmitted"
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
import { Picture, Headset, VideoPlay, VideoPause } from '@element-plus/icons-vue'

const form = ref({
  questionType: 'PHOTO_DESCRIPTION',
  difficulty: 'beginner',
  count: 1
})

const loading = ref(false)
const started = ref(false)
const questions = ref<any[]>([])
const currentIndex = ref(0)
const userAnswer = ref('')
const result = ref<any>(null)
const showNext = ref(false)
const correctCount = ref(0)
const hasSubmitted = ref(false)
const isPlaying = ref(false)

let speechSynthesis: SpeechSynthesis | null = null
let currentUtterance: SpeechSynthesisUtterance | null = null

const currentQuestion = computed(() => questions.value[currentIndex.value])

const initSpeech = () => {
  if ('speechSynthesis' in window) {
    speechSynthesis = window.speechSynthesis
  } else {
    ElMessage.warning('您的浏览器不支持语音播报，请使用最新版Chrome或Edge浏览器')
  }
}

const playOptions = async () => {
  if (!speechSynthesis || !currentQuestion.value) {
    ElMessage.error('语音播报不可用')
    return
  }
  
  isPlaying.value = true
  speechSynthesis.cancel()
  
  const options = currentQuestion.value.options
  const optionTexts = options.map((opt: string) => opt).join('. ')
  
  const utterance = new SpeechSynthesisUtterance(optionTexts)
  utterance.lang = 'en-US'
  utterance.rate = 0.9
  utterance.pitch = 1
  
  utterance.onend = () => {
    isPlaying.value = false
  }
  
  utterance.onerror = () => {
    isPlaying.value = false
    ElMessage.error('语音播报失败')
  }
  
  currentUtterance = utterance
  speechSynthesis.speak(utterance)
}

const stopPlaying = () => {
  if (speechSynthesis) {
    speechSynthesis.cancel()
    isPlaying.value = false
  }
}

const startPractice = async () => {
  loading.value = true
  try {
    const res = await questionApi.generateListening(form.value)
    questions.value = res.data.data.questions
    started.value = true
    currentIndex.value = 0
    correctCount.value = 0
    hasSubmitted.value = false
    initSpeech()
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '生成题目失败')
  } finally {
    loading.value = false
  }
}

const submitAnswer = async () => {
  try {
    stopPlaying()
    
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
    hasSubmitted.value = true
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '提交失败')
  }
}

const nextQuestion = () => {
  currentIndex.value++
  userAnswer.value = ''
  result.value = null
  showNext.value = false
  hasSubmitted.value = false
  stopPlaying()
}

const reset = () => {
  started.value = false
  questions.value = []
  currentIndex.value = 0
  userAnswer.value = ''
  result.value = null
  showNext.value = false
  hasSubmitted.value = false
  stopPlaying()
}
</script>

<style scoped>
.listening-practice {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.question-text {
  font-size: 16px;
  margin: 20px 0;
  line-height: 1.6;
}

.image-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 300px;
  background: #f5f7fa;
  color: #909399;
}

.image-placeholder .el-icon {
  font-size: 60px;
  margin-bottom: 10px;
}
</style>
