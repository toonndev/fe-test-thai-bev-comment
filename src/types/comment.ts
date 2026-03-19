export interface Comment {
  id: number
  author_name: string
  content: string
  created_at: string
  updated_at: string
}

export interface CreateCommentPayload {
  author_name: string
  content: string
}
