import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('review_reaction', { schema: 'public' })
export class ReviewReactionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'review_id', nullable: false })
  reviewId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
