import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_page', { schema: 'public' })
export class AppPageEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'path', nullable: true })
  path!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'title', nullable: true })
  title!: unknown

  @Column('jsonb', { name: 'craft_data', nullable: true })
  craftData!: unknown

  @Column('text', { name: 'editor_id', nullable: true })
  editorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown

  @Column('text', { name: 'language', nullable: true })
  language!: unknown
}
