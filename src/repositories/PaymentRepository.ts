import { DataSource, EntityManager, In, IsNull, LessThan, MoreThan, Not, Raw } from 'typeorm'
import { PaymentLog } from '../entities'

export class PaymentRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async createPayments(paymentLogs: PaymentLog[], manager: EntityManager): Promise<PaymentLog[]> {
    return manager.getRepository(PaymentLog).save(paymentLogs)
  }

  async getPaymentByNo(paymentNo: string, manager?: EntityManager): Promise<PaymentLog | null> {
    return this.manager(manager).getRepository(PaymentLog).findOne({
      where: { no: paymentNo },
      relations: { order: { member: true, orderProducts: true, orderDiscounts: true } },
    })
  }

  async getShouldIssueInvoicePaymentLogs(limit: number, manager?: EntityManager): Promise<PaymentLog[]> {
    const now = new Date()
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)
    return this.manager(manager).getRepository(PaymentLog).find({
      where: {
        price: MoreThan(0),
        status: 'SUCCESS',
        invoiceGatewayId: Not(IsNull()),
        paymentDueAt: LessThan(now),
        paidAt: MoreThan(threeDaysAgo),
        gateway: Not(In(['lodestar', 'manual'])),
        invoiceOptions: Raw(
          (alias) =>
            `(${alias} ->> 'status' IS NULL OR (${alias} ->> 'status' != 'SUCCESS' AND (${alias} ->> 'retry')::numeric < 5))`,
        ),
      },
      take: limit,
      relations: { order: true },
    })
  }
}
