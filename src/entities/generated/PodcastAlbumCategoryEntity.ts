import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_album_category', { schema: 'public' })
export class PodcastAlbumCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_album_id', nullable: false })
  podcastAlbumId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
