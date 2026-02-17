import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('file', { schema: 'public' })
export class FileEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'excerpt', nullable: false })
  excerpt!: unknown

  @Column('text', { name: 'uri', nullable: false })
  uri!: unknown

  @Column('numeric', { name: 'size', nullable: false })
  size!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('text', { name: 'checksum', nullable: false })
  checksum!: unknown

  @Column('text', { name: 'mime_type', nullable: false })
  mimeType!: unknown

  @Column('jsonb', { name: 'metadata', nullable: false })
  metadata!: unknown

  @Column('text', { name: 'thumbnail', nullable: true })
  thumbnail!: unknown

  @Column('text', { name: 'acl', nullable: false })
  acl!: unknown

  @Column('integer', { name: 'viewed_count', nullable: false })
  viewedCount!: unknown

  @Column('timestamp with time zone', { name: 'viewed_at', nullable: true })
  viewedAt!: unknown

  @Column('timestamp with time zone', { name: 'starred_at', nullable: true })
  starredAt!: unknown

  @Column('text', { name: 'created_by', nullable: false })
  createdBy!: unknown

  @Column('text', { name: 'updated_by', nullable: false })
  updatedBy!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'purge_at', nullable: true })
  purgeAt!: unknown
}
