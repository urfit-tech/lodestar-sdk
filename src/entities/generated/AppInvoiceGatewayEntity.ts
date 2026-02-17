import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_invoice_gateway', { schema: 'public' })
export class AppInvoiceGatewayEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'gateway_id', nullable: false })
  gatewayId!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
