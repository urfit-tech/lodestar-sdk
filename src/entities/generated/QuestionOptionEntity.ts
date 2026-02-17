import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('question_option', { schema: 'public' })
export class QuestionOptionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'question_id', nullable: false })
  questionId!: unknown

  @Column('text', { name: 'value', nullable: false })
  value!: unknown

  @Column('boolean', { name: 'is_answer', nullable: true })
  isAnswer!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
