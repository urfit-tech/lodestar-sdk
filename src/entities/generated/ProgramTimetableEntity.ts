import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_timetable', { schema: 'public' })
export class ProgramTimetableEntity {
  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('timestamp with time zone', { name: 'time', nullable: false })
  time!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown
}
