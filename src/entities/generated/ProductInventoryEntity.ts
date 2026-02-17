import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('product_inventory', { schema: 'public' })
export class ProductInventoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('text', { name: 'specification', nullable: true })
  specification!: unknown

  @Column('text', { name: 'status', nullable: true })
  status!: unknown

  @Column('integer', { name: 'quantity', nullable: false })
  quantity!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'comment', nullable: true })
  comment!: unknown
}
