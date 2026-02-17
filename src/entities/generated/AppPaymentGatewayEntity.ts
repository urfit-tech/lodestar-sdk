import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_payment_gateway', { schema: 'public' })
export class AppPaymentGatewayEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('uuid', { name: 'gateway_id', nullable: false })
  gatewayId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
