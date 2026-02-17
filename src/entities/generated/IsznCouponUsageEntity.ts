import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coupon_usage', { schema: 'public' })
export class IsznCouponUsageEntity {
  @Column('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('text', { name: 'couponid', nullable: false })
  couponid!: unknown

  @Column('timestamp with time zone', { name: 'addedat', nullable: true })
  addedat!: unknown

  @Column('uuid', { name: 'orderid', nullable: true })
  orderid!: unknown

  @PrimaryColumn('text', { name: 'unique', nullable: false })
  unique!: unknown
}
