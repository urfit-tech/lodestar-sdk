import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Voucher } from './Voucher'

@Index('voucher_code_code_key', ['code'], { unique: true })
@Entity('voucher_code', { schema: 'public' })
export class VoucherCode {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column('uuid', { name: 'voucher_plan_id' })
  voucherPlanId!: string

  @Column('text', { name: 'code' })
  code!: string

  @Column('integer', { name: 'count' })
  count!: number

  @Column('integer', { name: 'remaining' })
  remaining!: number

  @OneToMany(() => Voucher, (voucher) => voucher.voucherCode)
  vouchers!: Voucher[]
}
