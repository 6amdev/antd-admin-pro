import { useState, useEffect, useCallback } from 'react'
import { getCurrentUser, login as loginApi, logout as logoutApi } from '@/services/parse/auth'
import type { CurrentUser, LoginParams } from '@/types'

export const useAuth = () => {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchUser = useCallback(async () => {
    setLoading(true)
    const result = await getCurrentUser()
    setUser(result.data || null)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const login = async (params: LoginParams) => {
    const result = await loginApi(params)
    if (result.success && result.data) {
      setUser(result.data)
    }
    return result
  }

  const logout = async () => {
    const result = await logoutApi()
    if (result.success) {
      setUser(null)
    }
    return result
  }

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    refetch: fetchUser,
  }
}