import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('comment_reply', { schema: 'public' })
export class CommentReplyEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'comment_id', nullable: false })
  commentId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'content', nullable: false })
  content!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
