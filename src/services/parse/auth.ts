import Parse from '@/config/parse'
import type { LoginParams, CurrentUser, ApiResponse } from '@/types'

export async function login(params: LoginParams): Promise<ApiResponse<CurrentUser & { sessionToken: string }>> {
  try {
    const user = await Parse.User.logIn(params.username, params.password)
    
    return {
      success: true,
      data: {
        id: user.id,
        username: user.get('username'),
        email: user.get('email'),
        avatar: user.get('avatar')?.url(),
        role: user.get('role'),
        sessionToken: user.getSessionToken(),
      },
    }
  } catch (error: any) {
    return {
      success: false,
      errorMessage: error.message,
    }
  }
}

export async function logout(): Promise<ApiResponse> {
  try {
    await Parse.User.logOut()
    return { success: true }
  } catch (error: any) {
    return {
      success: false,
      errorMessage: error.message,
    }
  }
}

export async function getCurrentUser(): Promise<ApiResponse<CurrentUser>> {
  try {
    const user = Parse.User.current()
    
    if (!user) {
      return { success: false }
    }
    
    await user.fetch()
    
    return {
      success: true,
      data: {
        id: user.id,
        username: user.get('username'),
        email: user.get('email'),
        avatar: user.get('avatar')?.url(),
        role: user.get('role'),
        permissions: user.get('permissions') || [],
      },
    }
  } catch (error) {
    return { success: false }
  }
}