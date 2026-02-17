import jwt from 'jsonwebtoken'
import { AuthService } from '../src/services/AuthService'

describe('AuthService', () => {
  it('registers member and login with token', async () => {
    const dataSource = {
      transaction: async (cb: any) => cb({}),
    } as any
    const memberRepository = {
      getMemberByUsernameOrEmail: jest
        .fn()
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce({
          id: 'member-1',
          appId: 'app-1',
          role: 'general-member',
          passhash: 'hashed-password',
          refreshToken: 'refresh-1',
        }),
      registerMember: jest.fn().mockResolvedValue({ id: 'member-1' }),
    } as any

    const service = new AuthService(dataSource, memberRepository, 'secret')
    await service.registerMember({
      id: 'member-1',
      appId: 'app-1',
      role: 'general-member',
      username: 'user-1',
      email: 'user-1@example.com',
      name: 'User 1',
      passwordHash: 'hashed-password',
    })
    const loginResult = await service.login({
      appId: 'app-1',
      usernameOrEmail: 'user-1',
      passwordHash: 'hashed-password',
    })

    expect(memberRepository.registerMember).toHaveBeenCalled()
    expect(loginResult.memberId).toBe('member-1')
    const parsed = jwt.verify(loginResult.accessToken, 'secret') as any
    expect(parsed.memberId).toBe('member-1')
  })
})
