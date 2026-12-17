import { mutationOptions } from '@tanstack/react-query'
import { login } from './api/auth'
import type { LoginRequest } from './types/api'

export function loginMutation() {
  return mutationOptions({
    mutationKey: ['login'] as const,
    mutationFn: (body: LoginRequest) => login(body),
  })
}

export function loginErrorMessage(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: { message?: string; errorMessage?: string } } })
    ?.response?.data
  return data?.message || data?.errorMessage || fallback
}
