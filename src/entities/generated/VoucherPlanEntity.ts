import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('voucher_plan', { schema: 'public' })
export class VoucherPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('integer', { name: 'product_quantity_limit', nullable: false })
  productQuantityLimit!: unknown

  @Column('boolean', { name: 'is_transferable', nullable: false })
  isTransferable!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('integer', { name: 'sale_amount', nullable: true })
  saleAmount!: unknown

  @Column('text', { name: 'editor_id', nullable: true })
  editorId!: unknown

  @Column('text', { name: 'pin_code', nullable: true })
  pinCode!: unknown

  @Column('jsonb', { name: 'bonus_coins', nullable: true })
  bonusCoins!: unknown
}
