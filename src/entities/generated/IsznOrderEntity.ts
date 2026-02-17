import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_order', { schema: 'public' })
export class IsznOrderEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('text', { name: 'userid', nullable: false })
  userid!: unknown

  @Column('timestamp with time zone', { name: 'createdat', nullable: false })
  createdat!: unknown

  @Column('timestamp with time zone', { name: 'updatedat', nullable: false })
  updatedat!: unknown

  @Column('text', { name: 'paymenttype', nullable: true })
  paymenttype!: unknown

  @Column('text', { name: 'merchantorderno', nullable: true })
  merchantorderno!: unknown

  @Column('uuid', { name: 'invoiceid', nullable: true })
  invoiceid!: unknown

  @Column('text', { name: 'message', nullable: true })
  message!: unknown

  @Column('bigint', { name: 'totalamount', nullable: true })
  totalamount!: unknown
}
