import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_layout_template_config', { schema: 'public' })
export class ProgramLayoutTemplateConfigEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'module_data', nullable: true })
  moduleData!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('uuid', { name: 'program_layout_template_id', nullable: false })
  programLayoutTemplateId!: unknown

  @Column('boolean', { name: 'is_active', nullable: false })
  isActive!: unknown
}
