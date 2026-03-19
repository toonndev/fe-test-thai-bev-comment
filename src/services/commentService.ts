import axios from 'axios'
import type { Comment, CreateCommentPayload } from '../types/comment'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
})

export async function getComments(): Promise<Comment[]> {
  const response = await api.get<{ data: Comment[] }>('/comments')
  return response.data.data
}

export async function createComment(payload: CreateCommentPayload): Promise<Comment> {
  const response = await api.post<{ data: Comment }>('/comments', payload)
  return response.data.data
}
