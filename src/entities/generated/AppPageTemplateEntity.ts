import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_page_template', { schema: 'public' })
export class AppPageTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'root_node_id', nullable: false })
  rootNodeId!: unknown

  @Column('jsonb', { name: 'data', nullable: false })
  data!: unknown

  @Column('text', { name: 'author_id', nullable: false })
  authorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown
}
