import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('email_template', { schema: 'public' })
export class EmailTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('text', { name: 'content', nullable: false })
  content!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
