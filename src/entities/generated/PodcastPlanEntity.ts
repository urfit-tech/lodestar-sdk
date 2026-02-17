import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast_plan', { schema: 'public' })
export class PodcastPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'podcast_id', nullable: true })
  podcastId!: unknown

  @Column('boolean', { name: 'is_subscription', nullable: false })
  isSubscription!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('numeric', { name: 'period_amount', nullable: false })
  periodAmount!: unknown

  @Column('text', { name: 'period_type', nullable: false })
  periodType!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown

  @Column('text', { name: 'creator_id', nullable: false })
  creatorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
