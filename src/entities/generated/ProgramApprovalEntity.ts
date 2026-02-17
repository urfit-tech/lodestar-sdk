import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_approval', { schema: 'public' })
export class ProgramApprovalEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'feedback', nullable: true })
  feedback!: unknown
}
