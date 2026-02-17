import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('card_discount', { schema: 'public' })
export class CardDiscountEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'card_id', nullable: false })
  cardId!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('numeric', { name: 'amount', nullable: false })
  amount!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown
}
