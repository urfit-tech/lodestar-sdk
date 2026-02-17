import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_album', { schema: 'public' })
export class PodcastAlbumEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'author_id', nullable: false })
  authorId!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('boolean', { name: 'is_public', nullable: false })
  isPublic!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown
}
