import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_body', { schema: 'public' })
export class PodcastProgramBodyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
