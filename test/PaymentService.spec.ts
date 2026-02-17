import { OrderLog, PaymentLog } from '../src/entities'
import { PaymentService } from '../src/services/PaymentService'

describe('PaymentService', () => {
  it('marks payment and order as success', async () => {
    const payment = {
      no: 'payment-1',
      order: { id: 'order-1', status: 'UNPAID' } as OrderLog,
      options: {},
    } as PaymentLog

    const saved: any[] = []
    const manager = {
      getRepository: jest.fn().mockImplementation(() => ({
        save: async (entity: unknown) => {
          saved.push(entity)
          return entity
        },
      })),
    }
    const dataSource = {
      transaction: async (cb: any) => cb(manager),
    } as any
    const paymentRepository = {
      getPaymentByNo: jest.fn().mockResolvedValue(payment),
      getShouldIssueInvoicePaymentLogs: jest.fn(),
    } as any
    const invoiceRepository = {
      markInvoiceIssued: jest.fn(),
    } as any

    const service = new PaymentService(dataSource, paymentRepository, invoiceRepository)
    const result = await service.markPaymentSuccess('payment-1', { from: 'test' })

    expect(result.status).toBe('SUCCESS')
    expect(result.order.status).toBe('SUCCESS')
    expect(saved.length).toBe(2)
    expect(manager.getRepository).toHaveBeenNthCalledWith(1, PaymentLog)
    expect(manager.getRepository).toHaveBeenNthCalledWith(2, OrderLog)
  })

  it('issues invoice by payment no', async () => {
    const dataSource = {
      transaction: async (cb: any) => cb({}),
    } as any
    const paymentRepository = {
      getPaymentByNo: jest.fn(),
      getShouldIssueInvoicePaymentLogs: jest.fn(),
    } as any
    const invoiceRepository = {
      markInvoiceIssued: jest.fn().mockResolvedValue({ no: 'payment-1', invoiceIssuedAt: new Date() }),
    } as any
    const service = new PaymentService(dataSource, paymentRepository, invoiceRepository)

    const result = await service.issueInvoice('payment-1', { no: 'AB123' })

    expect(invoiceRepository.markInvoiceIssued).toHaveBeenCalled()
    expect(result.no).toBe('payment-1')
  })
})
