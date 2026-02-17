import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { OrderLog } from './OrderLog'
import { Product } from './Product'

@Index('order_product_order_id_name_product_id_key', ['name', 'orderId', 'productId'], { unique: true })
@Entity('order_product', { schema: 'public' })
export class OrderProduct {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column('text', { name: 'order_id' })
  orderId!: string

  @Column('text', { name: 'product_id' })
  productId!: string

  @Column('text', { name: 'name' })
  name!: string

  @Column('text', { name: 'description', nullable: true })
  description!: string | null

  @Column('numeric', { name: 'price' })
  price!: number

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: Date | null

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: Date | null

  @Column('boolean', { name: 'auto_renewed', default: () => 'false' })
  autoRenewed!: boolean

  @Column('jsonb', { name: 'options', nullable: true })
  options!: Record<string, unknown> | null

  @Column('timestamp without time zone', { name: 'delivered_at', nullable: true })
  deliveredAt!: Date | null

  @ManyToOne(() => OrderLog, (orderLog) => orderLog.orderProducts, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'order_id', referencedColumnName: 'id' }])
  order!: OrderLog

  @ManyToOne(() => Product, (product) => product.orderProducts, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'product_id', referencedColumnName: 'id' }])
  product!: Product
}
