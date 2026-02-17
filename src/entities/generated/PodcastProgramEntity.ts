import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_program', { schema: 'public' })
export class PodcastProgramEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_id', nullable: true })
  podcastId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'content_type', nullable: true })
  contentType!: unknown

  @Column('text', { name: 'creator_id', nullable: false })
  creatorId!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('numeric', { name: 'duration', nullable: false })
  duration!: unknown

  @Column('jsonb', { name: 'support_locales', nullable: true })
  supportLocales!: unknown

  @Column('text', { name: 'filename', nullable: true })
  filename!: unknown

  @Column('numeric', { name: 'duration_second', nullable: false })
  durationSecond!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('boolean', { name: 'is_individually_sale', nullable: false })
  isIndividuallySale!: unknown
}
