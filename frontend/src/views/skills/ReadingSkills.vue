<template>
  <div class="reading-skills">
    <el-card>
      <template #header>
        <h2>阅读技巧</h2>
      </template>
      
      <el-collapse v-model="activeNames">
        <el-collapse-item title="1. 快速浏览" name="1">
          <p>先快速浏览文章标题、首尾段和每段首句，了解文章大意。</p>
          <el-alert type="success" :closable="false" style="margin-top: 10px">
            技巧：注意文章的结构和逻辑关系
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="2. 定位信息" name="2">
          <p>根据题目关键词在文中定位相关段落。</p>
          <el-alert type="warning" :closable="false" style="margin-top: 10px">
            注意：专有名词、数字、时间等是很好的定位词
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="3. 理解上下文" name="3">
          <p>通过上下文推断生词含义，不要逐字翻译。</p>
          <el-alert type="info" :closable="false" style="margin-top: 10px">
            提示：注意同义词、反义词、举例等线索
          </el-alert>
        </el-collapse-item>
        
        <el-collapse-item title="4. 时间管理" name="4">
          <p>托业阅读75分钟100题，平均每题45秒。</p>
          <el-alert type="info" :closable="false" style="margin-top: 10px">
            建议：先易后难，不要在一题上花费太多时间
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
.reading-skills {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>
