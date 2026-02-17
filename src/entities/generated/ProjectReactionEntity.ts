import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_reaction', { schema: 'public' })
export class ProjectReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown
}
