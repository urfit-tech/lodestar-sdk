import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program_progress', { schema: 'public' })
export class PodcastProgramProgressEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('numeric', { name: 'progress', nullable: false })
  progress!: unknown

  @Column('numeric', { name: 'last_progress', nullable: false })
  lastProgress!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'podcast_album_id', nullable: true })
  podcastAlbumId!: unknown
}
