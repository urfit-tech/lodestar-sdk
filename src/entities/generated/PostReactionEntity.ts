import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post_reaction', { schema: 'public' })
export class PostReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'post_id', nullable: false })
  postId!: unknown
}
