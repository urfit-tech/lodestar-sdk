import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_audio', { schema: 'public' })
export class PodcastProgramAudioEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('jsonb', { name: 'data', nullable: false })
  data!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
