import { DataSource, EntityManager } from 'typeorm'
import { Member, MemberOauth } from '../entities'
import { RegisterMemberInput } from '../types/auth'

export class MemberRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async getMemberById(memberId: string, manager?: EntityManager): Promise<Member | null> {
    return this.manager(manager).getRepository(Member).findOne({ where: { id: memberId } })
  }

  async getMemberByUsernameOrEmail(appId: string, usernameOrEmail: string, manager?: EntityManager): Promise<Member | null> {
    const repo = this.manager(manager).getRepository(Member)
    return repo
      .createQueryBuilder('member')
      .where('member.app_id = :appId', { appId })
      .andWhere('(member.username = :usernameOrEmail OR member.email = :usernameOrEmail)', { usernameOrEmail })
      .getOne()
  }

  async registerMember(input: RegisterMemberInput, manager?: EntityManager): Promise<Member> {
    const m = this.manager(manager)
    const memberRepo = m.getRepository(Member)
    const memberOauthRepo = m.getRepository(MemberOauth)

    const member = memberRepo.create({
      id: input.id,
      appId: input.appId,
      role: input.role,
      username: input.username,
      email: input.email,
      name: input.name,
      passhash: input.passwordHash ?? null,
      pictureUrl: input.pictureUrl ?? null,
      metadata: input.metadata ?? {},
      isBusiness: input.isBusiness ?? false,
    })
    const savedMember = await memberRepo.save(member)

    if (input.oauths && input.oauths.length > 0) {
      for (const oauth of input.oauths) {
        const existing = await memberOauthRepo.findOne({
          where: { memberId: savedMember.id, provider: oauth.provider },
        })
        if (existing) {
          existing.providerUserId = oauth.providerUserId
          existing.options = oauth.options ?? null
          await memberOauthRepo.save(existing)
        } else {
          await memberOauthRepo.save(
            memberOauthRepo.create({
              memberId: savedMember.id,
              provider: oauth.provider,
              providerUserId: oauth.providerUserId,
              options: oauth.options ?? null,
            }),
          )
        }
      }
    }

    return savedMember
  }
}
