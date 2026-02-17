import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('attend', { schema: 'public' })
export class AttendEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
