import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content', { schema: 'public' })
export class ProgramContentEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'content_section_id', nullable: false })
  contentSectionId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('numeric', { name: 'list_price', nullable: true })
  listPrice!: unknown

  @Column('uuid', { name: 'content_body_id', nullable: false })
  contentBodyId!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('numeric', { name: 'duration', nullable: true })
  duration!: unknown

  @Column('text', { name: 'content_type', nullable: true })
  contentType!: unknown

  @Column('boolean', { name: 'is_notify_update', nullable: false })
  isNotifyUpdate!: unknown

  @Column('timestamp with time zone', { name: 'notified_at', nullable: true })
  notifiedAt!: unknown

  @Column('text', { name: 'display_mode', nullable: false })
  displayMode!: unknown

  @Column('boolean', { name: 'pinned_status', nullable: false })
  pinnedStatus!: unknown
}
