import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('meet', { schema: 'public' })
export class MeetEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: false })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'nbf_at', nullable: true })
  nbfAt!: unknown

  @Column('timestamp with time zone', { name: 'exp_at', nullable: true })
  expAt!: unknown

  @Column('boolean', { name: 'auto_recording', nullable: false })
  autoRecording!: unknown

  @Column('jsonb', { name: 'options', nullable: false })
  options!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'target', nullable: false })
  target!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'host_member_id', nullable: false })
  hostMemberId!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'gateway', nullable: false })
  gateway!: unknown

  @Column('uuid', { name: 'service_id', nullable: true })
  serviceId!: unknown

  @Column('text', { name: 'recording_url', nullable: true })
  recordingUrl!: unknown

  @Column('text', { name: 'recording_type', nullable: true })
  recordingType!: unknown
}
