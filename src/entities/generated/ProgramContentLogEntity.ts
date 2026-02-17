import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_log', { schema: 'public' })
export class ProgramContentLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('numeric', { name: 'playback_rate', nullable: false })
  playbackRate!: unknown

  @Column('numeric', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('numeric', { name: 'ended_at', nullable: false })
  endedAt!: unknown
}
