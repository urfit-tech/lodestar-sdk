import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('certificate', { schema: 'public' })
export class CertificateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('uuid', { name: 'certificate_template_id', nullable: true })
  certificateTemplateId!: unknown

  @Column('text', { name: 'qualification', nullable: true })
  qualification!: unknown

  @Column('text', { name: 'period_type', nullable: true })
  periodType!: unknown

  @Column('numeric', { name: 'period_amount', nullable: true })
  periodAmount!: unknown

  @Column('text', { name: 'author_id', nullable: false })
  authorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'code', nullable: true })
  code!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown
}
