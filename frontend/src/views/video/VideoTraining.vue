<template>
  <div class="video-training">
    <el-card>
      <template #header>
        <h2>视频训练</h2>
      </template>
      
      <el-row :gutter="20">
        <el-col :span="8" v-for="video in videos" :key="video.id">
          <el-card shadow="hover" :body-style="{ padding: '0px' }">
            <img :src="video.thumbnail" style="width: 100%; height: 150px; object-fit: cover" />
            <div style="padding: 14px">
              <h4>{{ video.title }}</h4>
              <div class="bottom">
                <span>{{ video.duration }}</span>
                <el-button type="primary" size="small" @click="playVideo(video.id)">
                  播放
                </el-button>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const videos = ref([
  { id: 1, title: '商务会议对话', duration: '5:30', thumbnail: 'https://via.placeholder.com/300x150' },
  { id: 2, title: '机场场景对话', duration: '4:20', thumbnail: 'https://via.placeholder.com/300x150' },
  { id: 3, title: '餐厅点餐对话', duration: '3:45', thumbnail: 'https://via.placeholder.com/300x150' }
])

const playVideo = (id: number) => {
  router.push(`/videos/${id}`)
}
</script>

<style scoped>
.video-training {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

.bottom {
  margin-top: 13px;
  line-height: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
