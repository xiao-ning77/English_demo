<template>
  <div class="video-play">
    <el-card>
      <h2>视频播放</h2>
      <div style="background: #000; height: 400px; display: flex; align-items: center; justify-content: center; margin: 20px 0">
        <p style="color: white">视频播放区域</p>
      </div>
      
      <el-card style="margin-top: 20px">
        <template #header>
          <span>理解问题</span>
        </template>
        <p>视频中讨论的主要内容是什么？</p>
        <el-radio-group v-model="answer">
          <el-radio label="A" style="display: block; margin: 10px 0">A. 项目进度</el-radio>
          <el-radio label="B" style="display: block; margin: 10px 0">B. 会议安排</el-radio>
          <el-radio label="C" style="display: block; margin: 10px 0">C. 预算讨论</el-radio>
          <el-radio label="D" style="display: block; margin: 10px 0">D. 人员调整</el-radio>
        </el-radio-group>
        <el-button type="primary" style="margin-top: 20px" @click="submit">提交答案</el-button>
      </el-card>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const answer = ref('')

const submit = () => {
  if (!answer.value) {
    ElMessage.warning('请选择答案')
    return
  }
  ElMessage.success('提交成功！')
}
</script>

<style scoped>
.video-play {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>
