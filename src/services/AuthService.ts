import jwt from 'jsonwebtoken'
import { DataSource } from 'typeorm'
import { DomainError } from '../errors/DomainError'
import { MemberRepository } from '../repositories/MemberRepository'
import { AuthTokenPayload, LoginInput, RegisterMemberInput } from '../types/auth'

export class AuthService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly memberRepository: MemberRepository,
    private readonly jwtSecret: string,
  ) {}

  async registerMember(input: RegisterMemberInput) {
    return this.dataSource.transaction(async (manager) => {
      const existing = await this.memberRepository.getMemberByUsernameOrEmail(input.appId, input.username, manager)
      if (existing) {
        throw new DomainError('E_MEMBER_EXISTS', 'member with same username already exists')
      }
      return this.memberRepository.registerMember(input, manager)
    })
  }

  async login(input: LoginInput): Promise<{ accessToken: string; refreshToken: string; memberId: string }> {
    const member = await this.memberRepository.getMemberByUsernameOrEmail(input.appId, input.usernameOrEmail)
    if (!member) {
      throw new DomainError('E_MEMBER_NOT_FOUND', 'member not found')
    }
    if (member.passhash !== input.passwordHash) {
      throw new DomainError('E_INVALID_PASSWORD', 'password is invalid')
    }

    const payload: AuthTokenPayload = {
      memberId: member.id,
      appId: member.appId,
      role: member.role,
    }

    const accessToken = jwt.sign(payload, this.jwtSecret, { expiresIn: '1d' })
    return {
      accessToken,
      refreshToken: member.refreshToken,
      memberId: member.id,
    }
  }

  verifyAccessToken(token: string): AuthTokenPayload {
    return jwt.verify(token, this.jwtSecret) as AuthTokenPayload
  }
}
