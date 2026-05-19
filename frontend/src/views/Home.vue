<template>
  <div class="home">
    <el-container>
      <el-header>
        <h1>托业英语学习应用</h1>
      </el-header>
      <el-main>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card shadow="hover" class="menu-card">
              <h2>听力练习</h2>
              <p>提升听力理解能力</p>
              <el-button type="primary" @click="$router.push('/practice/listening')">
                开始练习
              </el-button>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card shadow="hover" class="menu-card">
              <h2>阅读练习</h2>
              <p>增强阅读理解技巧</p>
              <el-button type="primary" @click="$router.push('/practice/reading')">
                开始练习
              </el-button>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card shadow="hover" class="menu-card">
              <h2>模拟考试</h2>
              <p>完整托业考试体验</p>
              <el-button type="primary" @click="$router.push('/exam/start')">
                开始考试
              </el-button>
            </el-card>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 20px">
          <el-col :span="6">
            <el-card shadow="hover" class="menu-card">
              <h3>听力技巧</h3>
              <el-button @click="$router.push('/skills/listening')">查看</el-button>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="menu-card">
              <h3>阅读技巧</h3>
              <el-button @click="$router.push('/skills/reading')">查看</el-button>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="menu-card">
              <h3>视频训练</h3>
              <el-button @click="$router.push('/videos')">开始</el-button>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="menu-card">
              <h3>练习报告</h3>
              <el-button @click="$router.push('/reports/practice')">查看</el-button>
            </el-card>
          </el-col>
        </el-row>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.el-header {
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.el-header h1 {
  font-size: 32px;
  font-weight: bold;
}

.menu-card {
  text-align: center;
  padding: 20px;
}

.menu-card h2 {
  margin-bottom: 10px;
  color: #303133;
}

.menu-card h3 {
  margin-bottom: 10px;
  color: #303133;
}

.menu-card p {
  color: #909399;
  margin-bottom: 20px;
}
</style>
