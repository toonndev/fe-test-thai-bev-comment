<script setup lang="ts">
import type { Comment } from '../types/comment'

const props = defineProps<{
  comment: Comment
}>()

function getInitial(name: string): string {
  return name.charAt(0).toUpperCase()
}
</script>

<template>
  <div class="comment-item">
    <div class="avatar">{{ getInitial(props.comment.author_name) }}</div>
    <div class="comment-body">
      <span class="author-name">{{ props.comment.author_name }}</span>
      <p class="content">{{ props.comment.content }}</p>
    </div>
  </div>
</template>

<style scoped>
.comment-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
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

.comment-body {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: bold;
  font-size: 14px;
}

.content {
  margin: 2px 0 0;
  font-size: 14px;
  color: #333;
}
</style>
