import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_coupon', { schema: 'public' })
export class IsznCouponEntity {
  @Column('timestamp with time zone', { name: 'startedat', nullable: true })
  startedat!: unknown

  @Column('timestamp with time zone', { name: 'endedat', nullable: true })
  endedat!: unknown

  @Column('integer', { name: 'amount', nullable: false })
  amount!: unknown

  @Column('integer', { name: 'count', nullable: false })
  count!: unknown

  @Column('integer', { name: 'constraint', nullable: true })
  constraint!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('integer', { name: 'type', nullable: true })
  type!: unknown
}
