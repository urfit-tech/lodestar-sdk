import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_plan', { schema: 'public' })
export class ProgramContentPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_plan_id', nullable: false })
  programPlanId!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown
}
