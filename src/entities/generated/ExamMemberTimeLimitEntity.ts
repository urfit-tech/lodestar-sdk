import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('exam_member_time_limit', { schema: 'public' })
export class ExamMemberTimeLimitEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'exam_id', nullable: false })
  examId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'expired_at', nullable: false })
  expiredAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'editor_id', nullable: true })
  editorId!: unknown
}
