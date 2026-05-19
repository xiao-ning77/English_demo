<template>
  <div class="practice-report">
    <el-card>
      <template #header>
        <h2>练习报告</h2>
      </template>
      
      <el-row :gutter="20">
        <el-col :span="6">
          <el-statistic title="总练习次数" :value="128" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="总题数" :value="640" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="正确率" :value="85" suffix="%" />
        </el-col>
        <el-col :span="6">
          <el-statistic title="学习时长" :value="32" suffix="小时" />
        </el-col>
      </el-row>

      <el-divider />

      <h3>最近练习记录</h3>
      <el-table :data="recentPractices" style="width: 100%">
        <el-table-column prop="date" label="日期" width="180" />
        <el-table-column prop="type" label="类型" width="120" />
        <el-table-column prop="count" label="题数" width="80" />
        <el-table-column prop="correct" label="正确数" width="80" />
        <el-table-column prop="rate" label="正确率" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const recentPractices = ref([
  { date: '2026-05-08', type: '听力练习', count: 10, correct: 8, rate: '80%' },
  { date: '2026-05-07', type: '阅读练习', count: 15, correct: 12, rate: '80%' },
  { date: '2026-05-06', type: '模拟考试', count: 200, correct: 170, rate: '85%' },
  { date: '2026-05-05', type: '听力练习', count: 20, correct: 16, rate: '80%' }
])
</script>

<style scoped>
.practice-report {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}
</style>
