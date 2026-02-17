import { DataSource } from 'typeorm'

export interface TriggerDeliverableInput {
  orderId: string
  orderProductId: string
  payload: Record<string, unknown>
}

export class TriggerService {
  constructor(private readonly dataSource: DataSource) {}

  async markOrderProductDelivered(orderProductId: string): Promise<void> {
    await this.dataSource.query(
      `UPDATE order_product SET delivered_at = NOW(), updated_at = NOW() WHERE id = $1`,
      [orderProductId],
    )
  }

  async appendOrderDeliverable(input: TriggerDeliverableInput): Promise<void> {
    await this.dataSource.query(
      `UPDATE order_product
       SET deliverables = COALESCE(deliverables, '[]'::jsonb) || $1::jsonb,
           updated_at = NOW()
       WHERE id = $2 AND order_id = $3`,
      [JSON.stringify([input.payload]), input.orderProductId, input.orderId],
    )
  }
}
