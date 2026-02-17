import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity_ticket', { schema: 'public' })
export class ActivityTicketEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: false })
  endedAt!: unknown

  @Column('numeric', { name: 'price', nullable: false })
  price!: unknown

  @Column('integer', { name: 'count', nullable: false })
  count!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('boolean', { name: 'is_published', nullable: false })
  isPublished!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('uuid', { name: 'activity_id', nullable: false })
  activityId!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
