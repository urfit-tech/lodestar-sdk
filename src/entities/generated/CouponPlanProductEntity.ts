import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('coupon_plan_product', { schema: 'public' })
export class CouponPlanProductEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'coupon_plan_id', nullable: false })
  couponPlanId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown
}
