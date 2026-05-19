<template>
  <div class="exam-result">
    <el-card>
      <el-result icon="success" title="考试完成！" sub-title="以下是您的考试成绩">
        <template #extra>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="听力得分">450分</el-descriptions-item>
            <el-descriptions-item label="阅读得分">400分</el-descriptions-item>
            <el-descriptions-item label="总分">
              <el-tag type="success" size="large">850分</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="正确率">85%</el-descriptions-item>
          </el-descriptions>
        </template>
      </el-result>

      <div style="margin-top: 20px; text-align: center">
        <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
        <el-button @click="$router.push('/reports/practice')">查看详细报告</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.exam-result {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>
