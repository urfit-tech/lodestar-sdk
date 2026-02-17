import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('point_log', { schema: 'public' })
export class PointLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('numeric', { name: 'point', nullable: false })
  point!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('text', { name: 'note', nullable: true })
  note!: unknown
}
