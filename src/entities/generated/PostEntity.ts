import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post', { schema: 'public' })
export class PostEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'video_url', nullable: true })
  videoUrl!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('integer', { name: 'views', nullable: false })
  views!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'code_name', nullable: true })
  codeName!: unknown

  @Column('text', { name: 'source', nullable: true })
  source!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown

  @Column('timestamp with time zone', { name: 'pinned_at', nullable: true })
  pinnedAt!: unknown
}
