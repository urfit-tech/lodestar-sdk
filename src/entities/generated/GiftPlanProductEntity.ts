import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('gift_plan_product', { schema: 'public' })
export class GiftPlanProductEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'gift_plan_id', nullable: false })
  giftPlanId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown
}
