import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Comment } from '../types/comment'
import { getComments, createComment } from '../services/commentService'

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Comment[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchComments() {
    loading.value = true
    error.value = null
    try {
      const data = await getComments()

      comments.value = data.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )

    } catch (e) {
      error.value = 'Failed to load comments'
    } finally {
      loading.value = false
    }
  }

  async function addComment(content: string) {
    error.value = null
    try {
      const newComment = await createComment({ author_name: 'Blend 285', content })
      comments.value.unshift(newComment)
    } catch (e) {
      error.value = 'Failed to add comment'
    }
  }

  return { comments, loading, error, fetchComments, addComment }
})
