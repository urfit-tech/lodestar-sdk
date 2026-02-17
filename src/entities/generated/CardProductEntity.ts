import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('card_product', { schema: 'public' })
export class CardProductEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'card_id', nullable: false })
  cardId!: unknown

  @Column('text', { name: 'product_type', nullable: false })
  productType!: unknown

  @Column('uuid', { name: 'target', nullable: false })
  target!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
