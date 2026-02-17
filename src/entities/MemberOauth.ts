import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Member } from './Member'

@Index('member_oauth_member_id_provider_key', ['memberId', 'provider'], { unique: true })
@Entity('member_oauth', { schema: 'public' })
export class MemberOauth {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column('text', { name: 'member_id' })
  memberId!: string

  @Column('text', { name: 'provider' })
  provider!: string

  @Column('text', { name: 'provider_user_id' })
  providerUserId!: string

  @Column('jsonb', { name: 'options', nullable: true })
  options!: Record<string, unknown> | null

  @ManyToOne(() => Member, (member) => member.memberOauths, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'member_id', referencedColumnName: 'id' }])
  member!: Member
}
