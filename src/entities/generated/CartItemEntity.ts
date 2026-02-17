import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('cart_item', { schema: 'public' })
export class CartItemEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'fingerprint', nullable: false })
  fingerprint!: unknown

  @Column('text', { name: 'class', nullable: false })
  class!: unknown

  @Column('jsonb', { name: 'target', nullable: false })
  target!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
