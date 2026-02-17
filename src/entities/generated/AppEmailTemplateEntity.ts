import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_email_template', { schema: 'public' })
export class AppEmailTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'catalog', nullable: false })
  catalog!: unknown

  @Column('uuid', { name: 'email_template_id', nullable: false })
  emailTemplateId!: unknown

  @Column('text', { name: 'subject', nullable: true })
  subject!: unknown
}
