import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('issue_reply_reaction', { schema: 'public' })
export class IssueReplyReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'issue_reply_id', nullable: false })
  issueReplyId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
