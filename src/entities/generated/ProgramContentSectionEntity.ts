import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_section', { schema: 'public' })
export class ProgramContentSectionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('boolean', { name: 'collapsed_status', nullable: false })
  collapsedStatus!: unknown
}
