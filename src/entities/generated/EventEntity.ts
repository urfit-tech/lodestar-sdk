import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('event', { schema: 'public' })
export class EventEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'source_target', nullable: true })
  sourceTarget!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'source_type', nullable: true })
  sourceType!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: false })
  endedAt!: unknown

  @Column('text', { name: 'rrule', nullable: true })
  rrule!: unknown

  @Column('timestamp with time zone', { name: 'until', nullable: true })
  until!: unknown

  @Column('text', { name: 'title', nullable: true })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('boolean', { name: 'is_all_day', nullable: false })
  isAllDay!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'location', nullable: true })
  location!: unknown
}
