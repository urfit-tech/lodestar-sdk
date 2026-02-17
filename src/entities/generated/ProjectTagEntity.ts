import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_tag', { schema: 'public' })
export class ProjectTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
