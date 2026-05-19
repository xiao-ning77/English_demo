<template>
  <div class="listening-skills">
    <el-card>
      <template #header>
        <h2>听力技巧</h2>
      </template>
      
      <el-collapse v-model="activeNames">
        <el-collapse-item title="1. 预判技巧" name="1">
          <p>在听录音前，快速浏览选项，预测可能出现的内容关键词。</p>
          <el-alert type="success" :closable="false" style="margin-top: 10px">
            技巧：关注who, what, when, where, why等疑问词
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="2. 关键词捕捉" name="2">
          <p>注意听转折词、否定词、数字、时间等重要信息。</p>
          <el-alert type="warning" :closable="false" style="margin-top: 10px">
            注意：but, however, although等转折词后面往往是重点
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="3. 语气语调" name="3">
          <p>通过说话者的语气、语调判断态度和情感。</p>
          <el-alert type="info" :closable="false" style="margin-top: 10px">
            提示：升调常表示疑问，降调表示肯定
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="4. 笔记技巧" name="4">
          <p>边听边记关键词，但不要记录太多影响理解。</p>
          <el-alert type="info" :closable="false" style="margin-top: 10px">
            建议：只记录人名、地点、数字、时间等关键信息
          </el-alert>
        </el-collapse-item>
      </el-collapse>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeNames = ref(['1'])
</script>

<style scoped>
.listening-skills {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>
