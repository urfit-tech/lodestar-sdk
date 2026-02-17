import { DataSource, EntityManager } from 'typeorm'
import { OrderDiscount, OrderLog, OrderProduct } from '../entities'
import { CreateOrderDiscountInput, CreateOrderInput, CreateOrderProductInput } from '../types/order'

export class OrderRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async getOrderById(orderId: string, manager?: EntityManager): Promise<OrderLog | null> {
    return this.manager(manager).getRepository(OrderLog).findOne({
      where: { id: orderId },
      relations: { member: true, orderProducts: true, orderDiscounts: true, paymentLogs: true },
    })
  }

  async createOrder(input: CreateOrderInput, manager: EntityManager): Promise<OrderLog> {
    const orderRepo = manager.getRepository(OrderLog)
    const productRepo = manager.getRepository(OrderProduct)
    const discountRepo = manager.getRepository(OrderDiscount)

    const order = orderRepo.create({
      id: input.orderId,
      memberId: input.memberId,
      appId: input.appId,
      paymentModel: input.paymentModel ?? null,
      invoiceOptions: input.invoiceOptions ?? {},
      shipping: input.shipping ?? null,
      options: input.options ?? null,
      customId: input.customId ?? null,
      status: input.status ?? 'UNPAID',
      expiredAt: input.expiredAt ?? null,
    })
    const savedOrder = await orderRepo.save(order)

    if (input.orderProducts.length > 0) {
      await productRepo.save(input.orderProducts.map((p) => productRepo.create(this.mapOrderProduct(input.orderId, p))))
    }

    if (input.orderDiscounts && input.orderDiscounts.length > 0) {
      await discountRepo.save(
        input.orderDiscounts.map((d) => discountRepo.create(this.mapOrderDiscount(input.orderId, d))),
      )
    }

    return savedOrder
  }

  private mapOrderProduct(orderId: string, input: CreateOrderProductInput): Partial<OrderProduct> {
    return {
      id: input.id,
      orderId,
      productId: input.productId,
      name: input.name,
      description: input.description ?? null,
      price: input.price,
      startedAt: input.startedAt ?? null,
      endedAt: input.endedAt ?? null,
      autoRenewed: input.autoRenewed ?? false,
      options: input.options ?? null,
    }
  }

  private mapOrderDiscount(orderId: string, input: CreateOrderDiscountInput): Partial<OrderDiscount> {
    return {
      orderId,
      name: input.name,
      description: input.description ?? null,
      price: input.price,
      type: input.type,
      target: input.target,
      options: input.options ?? null,
    }
  }
}
