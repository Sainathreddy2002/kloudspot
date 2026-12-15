import { api } from './client'
import type { LoginRequest, LoginResponse } from '../types/api'

function extractToken(payload: LoginResponse | string): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim()
    return trimmed || null
  }
  return payload.token ?? payload.accessToken ?? payload.jwt ?? null
}

export async function login(body: LoginRequest): Promise<string> {
  const { data } = await api.post<LoginResponse | string>('/api/auth/login', body)
  const token = extractToken(data)
  if (!token) {
    throw new Error('Login succeeded but no token was returned')
  }
  return token
}
