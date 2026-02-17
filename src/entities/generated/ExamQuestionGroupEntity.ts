import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('exam_question_group', { schema: 'public' })
export class ExamQuestionGroupEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'exam_id', nullable: false })
  examId!: unknown

  @Column('uuid', { name: 'question_group_id', nullable: false })
  questionGroupId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
