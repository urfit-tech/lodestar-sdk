import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('order_contact', { schema: 'public' })
export class OrderContactEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'order_id', nullable: false })
  orderId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'message', nullable: false })
  message!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'read_at', nullable: true })
  readAt!: unknown
}
