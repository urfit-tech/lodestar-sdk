import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('order_executor', { schema: 'public' })
export class OrderExecutorEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'order_id', nullable: false })
  orderId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('numeric', { name: 'ratio', nullable: false })
  ratio!: unknown
}
