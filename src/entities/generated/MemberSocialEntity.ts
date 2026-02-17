import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_social', { schema: 'public' })
export class MemberSocialEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'channel_id', nullable: false })
  channelId!: unknown

  @Column('text', { name: 'channel_url', nullable: true })
  channelUrl!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'profile_url', nullable: true })
  profileUrl!: unknown
}
