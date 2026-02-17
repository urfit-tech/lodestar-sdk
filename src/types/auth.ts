export interface RegisterMemberInput {
  id: string
  appId: string
  role: string
  username: string
  email: string
  name: string
  passwordHash?: string | null
  pictureUrl?: string | null
  metadata?: Record<string, unknown>
  isBusiness?: boolean
  oauths?: Array<{
    provider: string
    providerUserId: string
    options?: Record<string, unknown>
  }>
}

export interface LoginInput {
  appId: string
  usernameOrEmail: string
  passwordHash: string
}

export interface AuthTokenPayload {
  memberId: string
  appId: string
  role: string
}
