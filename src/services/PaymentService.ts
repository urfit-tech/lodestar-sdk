import { DataSource } from 'typeorm'
import { OrderLog, PaymentLog } from '../entities'
import { DomainError } from '../errors/DomainError'
import { InvoiceRepository } from '../repositories/InvoiceRepository'
import { PaymentRepository } from '../repositories/PaymentRepository'

export class PaymentService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly paymentRepository: PaymentRepository,
    private readonly invoiceRepository: InvoiceRepository,
  ) {}

  async markPaymentSuccess(paymentNo: string, paymentOptions?: Record<string, unknown>) {
    return this.dataSource.transaction(async (manager) => {
      const payment = await this.paymentRepository.getPaymentByNo(paymentNo, manager)
      if (!payment) {
        throw new DomainError('E_PAYMENT_NOT_FOUND', `payment not found: ${paymentNo}`)
      }

      payment.status = 'SUCCESS'
      payment.paidAt = new Date()
      payment.options = {
        ...(payment.options || {}),
        ...(paymentOptions || {}),
      }
      await manager.getRepository(PaymentLog).save(payment)

      const order = payment.order
      order.status = 'SUCCESS'
      order.lastPaidAt = payment.paidAt
      await manager.getRepository(OrderLog).save(order)

      return payment
    })
  }

  async getShouldIssueInvoicePaymentLogs(limit = 100) {
    return this.paymentRepository.getShouldIssueInvoicePaymentLogs(limit)
  }

  async issueInvoice(paymentNo: string, invoicePayload: Record<string, unknown>) {
    return this.dataSource.transaction(async (manager) => {
      const payment = await this.invoiceRepository.markInvoiceIssued(paymentNo, invoicePayload, manager)
      if (!payment) {
        throw new DomainError('E_PAYMENT_NOT_FOUND', `payment not found: ${paymentNo}`)
      }
      return payment
    })
  }
}
