import Parse from '@/config/parse'
import type { User, ApiResponse } from '@/types'

export async function getUsers(params?: {
  current?: number
  pageSize?: number
  keyword?: string
  role?: string
  status?: string
}): Promise<ApiResponse<User[]>> {
  try {
    const query = new Parse.Query(Parse.User)
    
    if (params?.keyword) {
      const usernameQuery = new Parse.Query(Parse.User)
      usernameQuery.contains('username', params.keyword)
      
      const emailQuery = new Parse.Query(Parse.User)
      emailQuery.contains('email', params.keyword)
      
      query._orQuery([usernameQuery, emailQuery])
    }
    
    if (params?.role) {
      query.equalTo('role', params.role)
    }
    
    if (params?.status) {
      query.equalTo('status', params.status)
    }
    
    const pageSize = params?.pageSize || 10
    const current = params?.current || 1
    query.limit(pageSize)
    query.skip((current - 1) * pageSize)
    query.descending('createdAt')
    
    const total = await query.count()
    const results = await query.find()
    
    const data: User[] = results.map((user) => ({
      id: user.id,
      objectId: user.id,
      username: user.get('username'),
      email: user.get('email'),
      avatar: user.get('avatar')?.url(),
      role: user.get('role'),
      phone: user.get('phone'),
      status: user.get('status') || 'active',
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    }))
    
    return {
      success: true,
      data,
      total,
    }
  } catch (error: any) {
    return {
      success: false,
      errorMessage: error.message,
    }
  }
}

export async function deleteUser(id: string): Promise<ApiResponse> {
  try {
    const query = new Parse.Query(Parse.User)
    const user = await query.get(id)
    await user.destroy()
    
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      errorMessage: error.message,
    }
  }
}