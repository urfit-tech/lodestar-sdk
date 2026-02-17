import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('issue', { schema: 'public' })
export class IssueEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'thread_id', nullable: false })
  threadId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'solved_at', nullable: true })
  solvedAt!: unknown

  @Column('boolean', { name: 'is_public', nullable: false })
  isPublic!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('text', { name: 'summary', nullable: true })
  summary!: unknown
}
