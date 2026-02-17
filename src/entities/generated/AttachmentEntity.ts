import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('attachment', { schema: 'public' })
export class AttachmentEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('text', { name: 'target', nullable: true })
  target!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('text', { name: 'content_type', nullable: true })
  contentType!: unknown

  @Column('text', { name: 'name', nullable: true })
  name!: unknown

  @Column('numeric', { name: 'size', nullable: false })
  size!: unknown

  @Column('text', { name: 'author_id', nullable: true })
  authorId!: unknown

  @Column('text', { name: 'thumbnail_url', nullable: true })
  thumbnailUrl!: unknown

  @Column('text', { name: 'filename', nullable: true })
  filename!: unknown

  @Column('numeric', { name: 'duration', nullable: true })
  duration!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('text', { name: 'family', nullable: true })
  family!: unknown

  @Column('uuid', { name: 'file_id', nullable: true })
  fileId!: unknown
}
