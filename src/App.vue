<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCommentStore } from './stores/commentStore'
import CommentItem from './components/CommentItem.vue'
import CommentInput from './components/CommentInput.vue'
import campImg from './assets/camp.jpg'

const store = useCommentStore()
const imgError = ref(false)
const dogCatSrc = campImg

onMounted(() => {
  store.fetchComments()
})
</script>

<template>
  <div class="app-wrapper">
    <header class="app-header">IT 08-1</header>

    <main class="app-main">
      <!-- Post -->
      <div class="post">
        <div class="post-author">
          <div class="avatar">C</div>
          <div class="post-meta">
            <span class="author-name">Change can</span>
            <span class="post-date">16 October 2021 16:00</span>
          </div>
        </div>

        <div class="post-image">
          <img
            v-if="!imgError"
            :src="dogCatSrc"
            alt="dog and cat"
            @error="imgError = true"
          />
          <div v-if="imgError" class="image-placeholder"></div>
        </div>
      </div>

      <!-- Comment Input -->
      <CommentInput />

      <!-- Error -->
      <p v-if="store.error" class="error-text">{{ store.error }}</p>

      <!-- Comment List -->
      <div v-if="store.loading" class="loading-text">Loading...</div>
      <div v-else class="comment-list">
        <CommentItem
          v-for="comment in store.comments"
          :key="comment.id"
          :comment="comment"
        />
      </div>
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #f3f4f6;
  font-family: sans-serif;
}
</style>

<style scoped>
.app-wrapper {
  min-height: 100vh;
}

.app-header {
  height: 48px;
  background-color: #add9eb;
  color: #181717;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 1px;
}

.app-main {
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
  background-color: #fff;
  min-height: calc(100vh - 48px);
}

.post-author {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 50%;
  background-color: #3b82f6;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
}

.post-meta {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: bold;
  font-size: 14px;
}

.post-date {
  font-size: 12px;
  color: #666;
}

.post-image {
  margin-bottom: 12px;
}

.post-image img {
  max-width: 100%;
  border-radius: 8px;
  display: block;
}

.image-placeholder {
  width: 100%;
  height: 200px;
  background-color: #d1d5db;
  border-radius: 8px;
  display: none;
}

.comment-list {
  margin-top: 8px;
}

.error-text {
  color: #ef4444;
  font-size: 13px;
  margin: 4px 0;
}

.loading-text {
  color: #999;
  font-size: 14px;
  text-align: center;
  padding: 16px 0;
}
</style>
