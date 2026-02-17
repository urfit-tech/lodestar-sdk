import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('voucher_plan_product', { schema: 'public' })
export class VoucherPlanProductEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'voucher_plan_id', nullable: false })
  voucherPlanId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown
}
