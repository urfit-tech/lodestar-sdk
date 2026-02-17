import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('social_card_subscriber', { schema: 'public' })
export class SocialCardSubscriberEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: true })
  memberId!: unknown

  @Column('uuid', { name: 'social_card_id', nullable: false })
  socialCardId!: unknown

  @Column('text', { name: 'member_channel_id', nullable: true })
  memberChannelId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
