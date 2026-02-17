import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_plan', { schema: 'public' })
export class ProgramPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('integer', { name: 'type', nullable: false })
  type!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('jsonb', { name: 'gains', nullable: true })
  gains!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('text', { name: 'period_type', nullable: true })
  periodType!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('numeric', { name: 'discount_down_price', nullable: false })
  discountDownPrice!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown

  @Column('numeric', { name: 'period_amount', nullable: true })
  periodAmount!: unknown

  @Column('boolean', { name: 'auto_renewed', nullable: false })
  autoRenewed!: unknown

  @Column('boolean', { name: 'is_participants_visible', nullable: false })
  isParticipantsVisible!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('boolean', { name: 'is_countdown_timer_visible', nullable: false })
  isCountdownTimerVisible!: unknown

  @Column('numeric', { name: 'group_buying_people', nullable: true })
  groupBuyingPeople!: unknown

  @Column('integer', { name: 'remind_period_amount', nullable: true })
  remindPeriodAmount!: unknown

  @Column('text', { name: 'remind_period_type', nullable: true })
  remindPeriodType!: unknown

  @Column('boolean', { name: 'is_primary', nullable: false })
  isPrimary!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('uuid', { name: 'card_id', nullable: true })
  cardId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'sale_price_prefix', nullable: true })
  salePricePrefix!: unknown

  @Column('text', { name: 'sale_price_suffix', nullable: true })
  salePriceSuffix!: unknown

  @Column('text', { name: 'list_price_prefix', nullable: true })
  listPricePrefix!: unknown

  @Column('text', { name: 'list_price_suffix', nullable: true })
  listPriceSuffix!: unknown

  @Column('text', { name: 'price_description', nullable: true })
  priceDescription!: unknown
}
