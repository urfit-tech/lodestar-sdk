import { App, Coupon, CouponCode, Member, MemberOauth, OrderDiscount, OrderLog, OrderProduct, PaymentLog, Voucher, VoucherCode } from '../src/entities'
import { DiscountRepository } from '../src/repositories/DiscountRepository'
import { InvoiceRepository } from '../src/repositories/InvoiceRepository'
import { MemberRepository } from '../src/repositories/MemberRepository'
import { OrderRepository } from '../src/repositories/OrderRepository'
import { PaymentRepository } from '../src/repositories/PaymentRepository'

describe('Repositories', () => {
  it('member repository supports register + query', async () => {
    const queryBuilder = {
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue({ id: 'member-1' }),
    }
    const oauthRepo = {
      findOne: jest.fn().mockResolvedValue(null),
      save: jest.fn(),
      create: jest.fn((v) => v),
    }
    const memberRepo = {
      findOne: jest.fn(),
      save: jest.fn().mockResolvedValue({ id: 'member-1' }),
      create: jest.fn((v) => v),
      createQueryBuilder: jest.fn().mockReturnValue(queryBuilder),
    }
    const manager = {
      getRepository: jest.fn((entity) => (entity === MemberOauth ? oauthRepo : memberRepo)),
    }
    const dataSource = { manager } as any
    const repo = new MemberRepository(dataSource)

    await expect(repo.getMemberByUsernameOrEmail('app-sdk', 'foo')).resolves.toEqual({ id: 'member-1' })
    await repo.registerMember({
      id: 'member-1',
      appId: 'app-sdk',
      role: 'general-member',
      username: 'foo',
      email: 'foo@example.com',
      name: 'Foo',
      oauths: [{ provider: 'google', providerUserId: 'g1' }],
    })
    expect(memberRepo.save).toHaveBeenCalled()
    expect(oauthRepo.save).toHaveBeenCalled()
  })

  it('order repository creates order and loads by id', async () => {
    const orderRepo = { create: jest.fn((v) => v), save: jest.fn().mockResolvedValue({ id: 'order-1' }), findOne: jest.fn() }
    const productRepo = { create: jest.fn((v) => v), save: jest.fn() }
    const discountRepo = { create: jest.fn((v) => v), save: jest.fn() }
    const manager = {
      getRepository: jest.fn((entity) => {
        if (entity === OrderLog) return orderRepo
        if (entity === OrderProduct) return productRepo
        if (entity === OrderDiscount) return discountRepo
        return orderRepo
      }),
    }
    const dataSource = { manager } as any
    const repo = new OrderRepository(dataSource)
    await repo.createOrder(
      {
        orderId: 'order-1',
        memberId: 'member-1',
        appId: 'app-sdk',
        orderProducts: [{ id: 'op-1', productId: 'p-1', name: 'n', price: 1 }],
      },
      manager as any,
    )
    expect(orderRepo.save).toHaveBeenCalled()
    expect(productRepo.save).toHaveBeenCalled()
  })

  it('payment repository and invoice repository call expected operations', async () => {
    const paymentRepo = {
      save: jest.fn().mockResolvedValue([]),
      findOne: jest.fn().mockResolvedValue({
        no: 'p1',
        invoiceOptions: {},
        order: { id: 'o1', invoiceIssuedAt: null },
      }),
      find: jest.fn().mockResolvedValue([]),
    }
    const manager = {
      getRepository: jest.fn(() => paymentRepo),
      query: jest.fn(),
    }
    const dataSource = { manager } as any

    const pRepo = new PaymentRepository(dataSource)
    await pRepo.createPayments([{ no: 'p1' } as PaymentLog], manager as any)
    await pRepo.getShouldIssueInvoicePaymentLogs(10)
    expect(paymentRepo.find).toHaveBeenCalled()

    const iRepo = new InvoiceRepository(dataSource)
    const result = await iRepo.markInvoiceIssued('p1', { invoiceNumber: 'A1' }, manager as any)
    expect(result?.invoiceOptions).toBeTruthy()
    expect(manager.query).toHaveBeenCalled()
  })

  it('discount repository locks and redeems coupon/voucher', async () => {
    const couponCodeQb = {
      setLock: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue({ id: 'cc1' }),
    }
    const voucherCodeQb = {
      setLock: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue({ id: 'vc1' }),
    }
    const couponCodeRepo = { createQueryBuilder: jest.fn().mockReturnValue(couponCodeQb) }
    const voucherCodeRepo = { createQueryBuilder: jest.fn().mockReturnValue(voucherCodeQb) }
    const couponRepo = { create: jest.fn((v) => v), save: jest.fn().mockResolvedValue({ id: 'c1' }) }
    const voucherRepo = { create: jest.fn((v) => v), save: jest.fn().mockResolvedValue({ id: 'v1' }) }

    const manager = {
      getRepository: jest.fn((entity) => {
        if (entity === CouponCode) return couponCodeRepo
        if (entity === VoucherCode) return voucherCodeRepo
        if (entity === Coupon) return couponRepo
        if (entity === Voucher) return voucherRepo
        return couponRepo
      }),
    }
    const dataSource = { manager } as any
    const repo = new DiscountRepository(dataSource)

    await expect(repo.getCouponCodeWithLock('WELCOME100', 'app-sdk', manager as any)).resolves.toEqual({ id: 'cc1' })
    await expect(repo.redeemCoupon('member-sdk', 'cc1', manager as any)).resolves.toEqual({ id: 'c1' })
    await expect(repo.getVoucherCodeWithLock('NEWYEAR', manager as any)).resolves.toEqual({ id: 'vc1' })
    await expect(repo.redeemVoucher('member-sdk', 'vc1', manager as any)).resolves.toEqual({ id: 'v1' })
  })
})
