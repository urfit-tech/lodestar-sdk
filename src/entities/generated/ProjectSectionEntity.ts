import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_section', { schema: 'public' })
export class ProjectSectionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown
}
