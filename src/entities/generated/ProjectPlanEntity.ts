import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_plan', { schema: 'public' })
export class ProjectPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('numeric', { name: 'list_price', nullable: true })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('numeric', { name: 'discount_down_price', nullable: false })
  discountDownPrice!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('boolean', { name: 'is_subscription', nullable: false })
  isSubscription!: unknown

  @Column('numeric', { name: 'period_amount', nullable: true })
  periodAmount!: unknown

  @Column('text', { name: 'period_type', nullable: true })
  periodType!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown

  @Column('text', { name: 'deliverables', nullable: true })
  deliverables!: unknown

  @Column('boolean', { name: 'is_participants_visible', nullable: false })
  isParticipantsVisible!: unknown

  @Column('boolean', { name: 'is_physical', nullable: false })
  isPhysical!: unknown

  @Column('boolean', { name: 'is_limited', nullable: false })
  isLimited!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('boolean', { name: 'auto_renewed', nullable: false })
  autoRenewed!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown
}
