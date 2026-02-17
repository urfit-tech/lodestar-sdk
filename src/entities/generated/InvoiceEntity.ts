import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('invoice', { schema: 'public' })
export class InvoiceEntity {
  @Column('text', { name: 'order_id', nullable: false })
  orderId!: unknown

  @PrimaryColumn('text', { name: 'no', nullable: false })
  no!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('numeric', { name: 'price', nullable: true })
  price!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('uuid', { name: 'executor_id', nullable: true })
  executorId!: unknown

  @Column('timestamp with time zone', { name: 'revoked_at', nullable: true })
  revokedAt!: unknown
}
