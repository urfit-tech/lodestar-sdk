import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Coupon } from './Coupon'

@Index('coupon_plan_code_app_id_code_key', ['appId', 'code'], { unique: true })
@Entity('coupon_code', { schema: 'public' })
export class CouponCode {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column('uuid', { name: 'coupon_plan_id' })
  couponPlanId!: string

  @Column('text', { name: 'code' })
  code!: string

  @Column('integer', { name: 'count' })
  count!: number

  @Column('text', { name: 'app_id' })
  appId!: string

  @Column('integer', { name: 'remaining' })
  remaining!: number

  @OneToMany(() => Coupon, (coupon) => coupon.couponCode)
  coupons!: Coupon[]
}
