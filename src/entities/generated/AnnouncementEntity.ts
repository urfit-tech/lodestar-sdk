import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('announcement', { schema: 'public' })
export class AnnouncementEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'content', nullable: true })
  content!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('boolean', { name: 'is_universal_display', nullable: false })
  isUniversalDisplay!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('numeric', { name: 'remind_period_amount', nullable: true })
  remindPeriodAmount!: unknown

  @Column('text', { name: 'remind_period_type', nullable: true })
  remindPeriodType!: unknown

  @Column('text', { name: 'creator_id', nullable: false })
  creatorId!: unknown
}
