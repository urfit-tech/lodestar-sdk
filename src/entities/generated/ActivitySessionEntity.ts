import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_session', { schema: 'public' })
export class ActivitySessionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: false })
  endedAt!: unknown

  @Column('text', { name: 'location', nullable: true })
  location!: unknown

  @Column('uuid', { name: 'activity_id', nullable: false })
  activityId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('numeric', { name: 'threshold', nullable: true })
  threshold!: unknown

  @Column('text', { name: 'online_link', nullable: true })
  onlineLink!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
