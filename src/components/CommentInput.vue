<script setup lang="ts">
import { ref } from 'vue'
import { useCommentStore } from '../stores/commentStore'

const store = useCommentStore()
const inputText = ref('')

async function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && inputText.value.trim()) {
    await store.addComment(inputText.value.trim())
    inputText.value = ''
  }
}
</script>

<template>
  <div class="comment-input">
    <div class="avatar">B</div>
    <div class="input-body">
      <span class="author-name">Blend 285</span>
      <input
        type="text"
        v-model="inputText"
        placeholder="Comment"
        @keydown="handleKeydown"
      />
    </div>
  </div>
</template>

<style scoped>
.comment-input {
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

.input-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.author-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 4px;
}

input {
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 6px 10px;
  font-size: 14px;
  width: 100%;
  box-sizing: border-box;
  outline: none;
}

input:focus {
  border-color: #3b82f6;
}
</style>
