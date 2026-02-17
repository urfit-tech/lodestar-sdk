import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_tag', { schema: 'public' })
export class PodcastProgramTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
