<template>
  <div class="listening-preference">
    <el-card>
      <template #header>
        <h2>听力偏好设置</h2>
      </template>
      
      <el-form :model="form" label-width="120px">
        <el-form-item label="默认难度">
          <el-select v-model="form.difficulty">
            <el-option label="初级" value="beginner" />
            <el-option label="中级" value="intermediate" />
            <el-option label="高级" value="advanced" />
            <el-option label="专业级" value="expert" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="语速偏好">
          <el-slider v-model="form.speed" :min="0.5" :max="2" :step="0.1" show-input />
        </el-form-item>
        
        <el-form-item label="自动播放">
          <el-switch v-model="form.autoPlay" />
        </el-form-item>
        
        <el-form-item label="显示字幕">
          <el-switch v-model="form.showSubtitle" />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="saveSettings">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  difficulty: 'intermediate',
  speed: 1.0,
  autoPlay: true,
  showSubtitle: true
})

const saveSettings = () => {
  localStorage.setItem('listeningPreference', JSON.stringify(form.value))
  ElMessage.success('设置已保存')
}
</script>

<style scoped>
.listening-preference {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}
</style>
