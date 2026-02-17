import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_category', { schema: 'public' })
export class PodcastProgramCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
