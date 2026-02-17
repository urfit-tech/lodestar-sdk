import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_layout_template', { schema: 'public' })
export class ProgramLayoutTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('jsonb', { name: 'module_name', nullable: true })
  moduleName!: unknown

  @Column('text', { name: 'variant', nullable: true })
  variant!: unknown
}
