import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('cart_product', { schema: 'public' })
export class CartProductEntity {
  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
