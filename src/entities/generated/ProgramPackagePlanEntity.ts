import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_package_plan', { schema: 'public' })
export class ProgramPackagePlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_package_id', nullable: false })
  programPackageId!: unknown

  @Column('boolean', { name: 'is_subscription', nullable: false })
  isSubscription!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('numeric', { name: 'period_amount', nullable: true })
  periodAmount!: unknown

  @Column('text', { name: 'period_type', nullable: true })
  periodType!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('numeric', { name: 'discount_down_price', nullable: true })
  discountDownPrice!: unknown

  @Column('numeric', { name: 'position', nullable: false })
  position!: unknown

  @Column('boolean', { name: 'is_tempo_delivery', nullable: false })
  isTempoDelivery!: unknown

  @Column('boolean', { name: 'is_participants_visible', nullable: false })
  isParticipantsVisible!: unknown

  @Column('integer', { name: 'remind_period_amount', nullable: true })
  remindPeriodAmount!: unknown

  @Column('text', { name: 'remind_period_type', nullable: true })
  remindPeriodType!: unknown

  @Column('boolean', { name: 'is_countdown_timer_visible', nullable: false })
  isCountdownTimerVisible!: unknown
}
