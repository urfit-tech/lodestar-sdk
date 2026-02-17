import { OrderService } from '../src/services/OrderService'

describe('OrderService', () => {
  it('creates order and related records', async () => {
    const fakeOrder = { id: 'order-1' }
    const manager = {
      getRepository: jest.fn().mockReturnValue({
        create: (v: unknown) => v,
      }),
    }
    const dataSource = {
      transaction: async (cb: any) => cb(manager),
    } as any
    const orderRepository = {
      createOrder: jest.fn().mockResolvedValue(fakeOrder),
      getOrderById: jest.fn().mockResolvedValue({
        ...fakeOrder,
        orderProducts: [{ id: 'op-1' }],
        orderDiscounts: [{ id: 'od-1' }],
        paymentLogs: [{ no: 'order-10' }],
      }),
    } as any
    const paymentRepository = {
      createPayments: jest.fn().mockResolvedValue([]),
    } as any

    const service = new OrderService(dataSource, orderRepository, paymentRepository)
    const result = await service.createOrder({
      orderId: 'order-1',
      memberId: 'member-1',
      appId: 'app-1',
      orderProducts: [{ id: 'op-1', productId: 'p-1', name: 'P1', price: 100 }],
      orderDiscounts: [{ name: 'coupon', price: 10, type: 'Coupon', target: 'c-1' }],
      payments: [{ no: 'order-10', gateway: 'manual', method: 'cash', price: 90 }],
    })

    expect(orderRepository.createOrder).toHaveBeenCalled()
    expect(paymentRepository.createPayments).toHaveBeenCalled()
    expect(result).not.toBeNull()
    expect(result?.id).toBe('order-1')
  })
})
