import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('comment_reply_reaction', { schema: 'public' })
export class CommentReplyReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'comment_reply_id', nullable: false })
  commentReplyId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
