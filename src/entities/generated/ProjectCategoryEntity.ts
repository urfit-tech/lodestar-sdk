import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_category', { schema: 'public' })
export class ProjectCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
