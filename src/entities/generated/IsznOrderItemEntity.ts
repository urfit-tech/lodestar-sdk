import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('iszn_order_item', { schema: 'public' })
export class IsznOrderItemEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'orderid', nullable: false })
  orderid!: unknown

  @Column('uuid', { name: 'courseid', nullable: false })
  courseid!: unknown
}
