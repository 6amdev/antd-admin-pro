export interface User {
  id: string
  objectId: string
  username: string
  email: string
  avatar?: string
  role?: string
  phone?: string
  status?: 'active' | 'inactive' | 'banned'
  createdAt: string
  updatedAt: string
}

export interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

export interface CurrentUser {
  id: string
  username: string
  email: string
  avatar?: string
  role?: string
  permissions?: string[]
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  errorMessage?: string
  total?: number
}