import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from 'typeorm'
import { Coupon } from './Coupon'
import { Member } from './Member'
import { OrderDiscount } from './OrderDiscount'
import { OrderProduct } from './OrderProduct'
import { PaymentLog } from './PaymentLog'

@Index('order_log_pkey', ['id'], { unique: true })
@Index('order_log_custom_id_key', ['customId'], { unique: true })
@Entity('order_log', { schema: 'public' })
export class OrderLog {
  @PrimaryColumn('text')
  id!: string

  @Column('text', { name: 'member_id' })
  memberId!: string

  @Column('text', { name: 'app_id' })
  appId!: string

  @Column('integer', { name: 'discount_type', default: () => '0' })
  discountType!: number

  @Column('numeric', { name: 'discount_point', default: () => '0' })
  discountPoint!: number

  @Column('jsonb', { name: 'invoice_options' })
  invoiceOptions!: Record<string, unknown>

  @Column('numeric', { name: 'discount_price', default: () => '0' })
  discountPrice!: number

  @Column('jsonb', { name: 'payment_model', nullable: true })
  paymentModel!: Record<string, unknown> | null

  @Column('jsonb', { name: 'shipping', nullable: true })
  shipping!: Record<string, unknown> | null

  @Column('timestamp with time zone', { name: 'expired_at', nullable: true })
  expiredAt!: Date | null

  @Column('text', { name: 'status', default: () => "'UNKNOWN'" })
  status!: string

  @Column('timestamp with time zone', { name: 'last_paid_at', nullable: true })
  lastPaidAt!: Date | null

  @Column('boolean', { name: 'is_deleted', default: () => 'false' })
  isDeleted!: boolean

  @Column('jsonb', { name: 'options', nullable: true })
  options!: Record<string, unknown> | null

  @Column('text', { name: 'custom_id', nullable: true })
  customId!: string | null

  @Column('timestamp with time zone', { name: 'invoice_issued_at', nullable: true })
  invoiceIssuedAt!: Date | null

  @ManyToOne(() => Member, (member) => member.orderLogs, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'member_id', referencedColumnName: 'id' }])
  member!: Member

  @ManyToOne(() => Coupon, (coupon) => coupon.orderLogs, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'discount_coupon_id', referencedColumnName: 'id' }])
  discountCoupon!: Coupon

  @OneToMany(() => OrderProduct, (orderProduct) => orderProduct.order)
  orderProducts!: OrderProduct[]

  @OneToMany(() => OrderDiscount, (orderDiscount) => orderDiscount.order)
  orderDiscounts!: OrderDiscount[]

  @OneToMany(() => PaymentLog, (paymentLog) => paymentLog.order)
  paymentLogs!: PaymentLog[]
}
