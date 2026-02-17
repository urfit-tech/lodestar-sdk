import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('invoice_log', { schema: 'public' })
export class InvoiceLogEntity {
  @PrimaryColumn('text', { name: 'merchant_order_no', nullable: false })
  merchantOrderNo!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('text', { name: 'message', nullable: false })
  message!: unknown

  @Column('uuid', { name: 'app_invoice_gateway_id', nullable: false })
  appInvoiceGatewayId!: unknown

  @Column('text', { name: 'order_id', nullable: false })
  orderId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'invoice_number', nullable: true })
  invoiceNumber!: unknown

  @Column('text', { name: 'invoice_trans_no', nullable: true })
  invoiceTransNo!: unknown

  @Column('text', { name: 'invoice_random_number', nullable: true })
  invoiceRandomNumber!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
