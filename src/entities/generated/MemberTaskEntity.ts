import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_task', { schema: 'public' })
export class MemberTaskEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'priority', nullable: false })
  priority!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('timestamp with time zone', { name: 'due_at', nullable: true })
  dueAt!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'executor_id', nullable: true })
  executorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('text', { name: 'category_id', nullable: true })
  categoryId!: unknown

  @Column('text', { name: 'author_id', nullable: true })
  authorId!: unknown

  @Column('boolean', { name: 'has_meeting', nullable: false })
  hasMeeting!: unknown

  @Column('uuid', { name: 'meet_id', nullable: true })
  meetId!: unknown

  @Column('numeric', { name: 'meeting_hours', nullable: false })
  meetingHours!: unknown

  @Column('text', { name: 'meeting_gateway', nullable: true })
  meetingGateway!: unknown

  @Column('timestamp without time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('boolean', { name: 'is_private', nullable: false })
  isPrivate!: unknown
}
