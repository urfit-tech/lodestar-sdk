import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('order_product_file', { schema: 'public' })
export class OrderProductFileEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('jsonb', { name: 'data', nullable: true })
  data!: unknown

  @Column('uuid', { name: 'order_product_id', nullable: false })
  orderProductId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
