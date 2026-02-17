import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('issue_reaction', { schema: 'public' })
export class IssueReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'issue_id', nullable: false })
  issueId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
