import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('payment_method', { schema: 'public' })
export class PaymentMethodEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'display_name', nullable: true })
  displayName!: unknown
}
