import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise', { schema: 'public' })
export class MerchandiseEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'link', nullable: true })
  link!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'meta', nullable: true })
  meta!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'member_shop_id', nullable: true })
  memberShopId!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('boolean', { name: 'is_physical', nullable: false })
  isPhysical!: unknown

  @Column('boolean', { name: 'is_limited', nullable: false })
  isLimited!: unknown

  @Column('boolean', { name: 'is_customized', nullable: false })
  isCustomized!: unknown

  @Column('boolean', { name: 'is_countdown_timer_visible', nullable: false })
  isCountdownTimerVisible!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown
}
