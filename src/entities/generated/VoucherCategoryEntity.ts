import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('voucher_category', { schema: 'public' })
export class VoucherCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'voucher_plan_id', nullable: false })
  voucherPlanId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
