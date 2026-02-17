import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('playlist_podcast_program', { schema: 'public' })
export class PlaylistPodcastProgramEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'playlist_id', nullable: false })
  playlistId!: unknown

  @Column('uuid', { name: 'podcast_program_id', nullable: false })
  podcastProgramId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
