import { DataSource } from 'typeorm'
import { DomainError } from '../errors/DomainError'
import { OrderRepository } from '../repositories/OrderRepository'
import { PaymentRepository } from '../repositories/PaymentRepository'
import { CreateOrderInput } from '../types/order'
import { PaymentLog } from '../entities'

export class OrderService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly orderRepository: OrderRepository,
    private readonly paymentRepository: PaymentRepository,
  ) {}

  async createOrder(input: CreateOrderInput) {
    if (!input.memberId) {
      throw new DomainError('E_NULL_MEMBER', 'memberId is required')
    }
    if (!input.orderId) {
      throw new DomainError('E_NULL_ORDER', 'orderId is required')
    }
    if (!input.orderProducts || input.orderProducts.length === 0) {
      throw new DomainError('E_EMPTY_ORDER_PRODUCTS', 'orderProducts should not be empty')
    }

    return this.dataSource.transaction(async (manager) => {
      const order = await this.orderRepository.createOrder(input, manager)

      if (input.payments && input.payments.length > 0) {
        const payments = input.payments.map((payment) => {
          return manager.getRepository(PaymentLog).create({
            no: payment.no,
            orderId: order.id,
            gateway: payment.gateway,
            method: payment.method,
            price: payment.price,
            paymentDueAt: payment.paymentDueAt ?? null,
            customNo: payment.customNo ?? null,
            invoiceOptions: payment.invoiceOptions ?? {},
            options: payment.options ?? {},
            status: 'UNPAID',
          })
        })
        await this.paymentRepository.createPayments(payments, manager)
      }

      return this.orderRepository.getOrderById(order.id, manager)
    })
  }

  async getOrderById(orderId: string) {
    const order = await this.orderRepository.getOrderById(orderId)
    if (!order) {
      throw new DomainError('E_DB_GET_ORDER_NOT_FOUND', 'order not found')
    }
    return order
  }
}
