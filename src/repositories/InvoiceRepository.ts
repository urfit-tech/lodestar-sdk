import { DataSource, EntityManager } from 'typeorm'
import { PaymentLog } from '../entities'

export class InvoiceRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async markInvoiceIssued(
    paymentNo: string,
    invoiceOptions: Record<string, unknown>,
    manager: EntityManager,
  ): Promise<PaymentLog | null> {
    const paymentRepo = manager.getRepository(PaymentLog)
    const payment = await paymentRepo.findOne({
      where: { no: paymentNo },
      relations: { order: true },
    })
    if (!payment) {
      return null
    }

    payment.invoiceIssuedAt = new Date()
    payment.invoiceOptions = {
      ...(payment.invoiceOptions || {}),
      ...invoiceOptions,
      status: 'SUCCESS',
    }
    await paymentRepo.save(payment)

    payment.order.invoiceIssuedAt = new Date()
    await manager.query(
      `UPDATE order_log SET invoice_issued_at = $1 WHERE id = $2`,
      [payment.order.invoiceIssuedAt, payment.order.id],
    )

    return payment
  }

  async getPaymentByNo(paymentNo: string, manager?: EntityManager): Promise<PaymentLog | null> {
    return this.manager(manager).getRepository(PaymentLog).findOne({ where: { no: paymentNo }, relations: { order: true } })
  }
}
