import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('certificate_template', { schema: 'public' })
export class CertificateTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'template', nullable: false })
  template!: unknown

  @Column('text', { name: 'background_image', nullable: false })
  backgroundImage!: unknown

  @Column('text', { name: 'author_id', nullable: false })
  authorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown
}
