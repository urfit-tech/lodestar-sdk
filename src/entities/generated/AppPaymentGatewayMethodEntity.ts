import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_payment_gateway_method', { schema: 'public' })
export class AppPaymentGatewayMethodEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'app_gateway_id', nullable: false })
  appGatewayId!: unknown

  @Column('uuid', { name: 'method_id', nullable: false })
  methodId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown
}
