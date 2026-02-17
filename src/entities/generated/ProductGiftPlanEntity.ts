import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('product_gift_plan', { schema: 'public' })
export class ProductGiftPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('uuid', { name: 'gift_plan_id', nullable: true })
  giftPlanId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
