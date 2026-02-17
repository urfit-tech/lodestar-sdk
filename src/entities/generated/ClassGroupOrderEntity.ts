import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('class_group_order', { schema: 'public' })
export class ClassGroupOrderEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'class_group_id', nullable: false })
  classGroupId!: unknown

  @Column('text', { name: 'order_id', nullable: false })
  orderId!: unknown

  @Column('timestamp with time zone', { name: 'added_at', nullable: true })
  addedAt!: unknown
}
