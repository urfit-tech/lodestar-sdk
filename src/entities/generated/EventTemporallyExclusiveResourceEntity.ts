import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('event_temporally_exclusive_resource', { schema: 'public' })
export class EventTemporallyExclusiveResourceEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'temporally_exclusive_resource_id', nullable: false })
  temporallyExclusiveResourceId!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'role', nullable: true })
  role!: unknown

  @Column('uuid', { name: 'event_id', nullable: false })
  eventId!: unknown

  @Column('boolean', { name: 'is_exclusive', nullable: false })
  isExclusive!: unknown

  @Column('text', { name: 'is_attending', nullable: true })
  isAttending!: unknown
}
