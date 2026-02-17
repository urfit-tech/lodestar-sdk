import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_note', { schema: 'public' })
export class MemberNoteEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: true })
  memberId!: unknown

  @Column('text', { name: 'author_id', nullable: false })
  authorId!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('text', { name: 'status', nullable: true })
  status!: unknown

  @Column('integer', { name: 'duration', nullable: false })
  duration!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('text', { name: 'note', nullable: true })
  note!: unknown

  @Column('timestamp with time zone', { name: 'rejected_at', nullable: true })
  rejectedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'deleted_from', nullable: true })
  deletedFrom!: unknown

  @Column('text', { name: 'transcript', nullable: true })
  transcript!: unknown

  @Column('text', { name: 'member_task_id', nullable: true })
  memberTaskId!: unknown
}
