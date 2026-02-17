import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { OrderProduct } from './OrderProduct'

@Index('product_pkey', ['id'], { unique: true })
@Index('product_type_target', ['target', 'type'], {})
@Entity('product', { schema: 'public' })
export class Product {
  @PrimaryGeneratedColumn()
  id!: string

  @Column('text', { name: 'type' })
  type!: string

  @Column('text', { name: 'target' })
  target!: string

  @Column('text', { name: 'sku', nullable: true })
  sku!: string | null

  @Column('numeric', { name: 'coin_back', default: () => '0' })
  coinBack!: number

  @OneToMany(() => OrderProduct, (orderProduct) => orderProduct.product)
  orderProducts!: OrderProduct[]
}
