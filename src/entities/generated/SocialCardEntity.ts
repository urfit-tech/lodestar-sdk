import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('social_card', { schema: 'public' })
export class SocialCardEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'member_social_id', nullable: false })
  memberSocialId!: unknown

  @Column('text', { name: 'membership_id', nullable: true })
  membershipId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'badge_url', nullable: true })
  badgeUrl!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown
}
