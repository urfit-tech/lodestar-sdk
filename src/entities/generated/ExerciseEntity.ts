import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('exercise', { schema: 'public' })
export class ExerciseEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('jsonb', { name: 'answer', nullable: true })
  answer!: unknown

  @Column('uuid', { name: 'exam_id', nullable: true })
  examId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown
}
