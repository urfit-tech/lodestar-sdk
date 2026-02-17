import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_album_podcast_program', { schema: 'public' })
export class PodcastAlbumPodcastProgramEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_album_id', nullable: false })
  podcastAlbumId!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
