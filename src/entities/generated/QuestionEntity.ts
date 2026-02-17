import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('question', { schema: 'public' })
export class QuestionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'question_group_id', nullable: false })
  questionGroupId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'subject', nullable: false })
  subject!: unknown

  @Column('text', { name: 'layout', nullable: false })
  layout!: unknown

  @Column('text', { name: 'font', nullable: false })
  font!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'explanation', nullable: true })
  explanation!: unknown
}
