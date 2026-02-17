import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_package', { schema: 'public' })
export class ProgramPackageEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'creator_id', nullable: true })
  creatorId!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown

  @Column('boolean', { name: 'is_private', nullable: false })
  isPrivate!: unknown
}
