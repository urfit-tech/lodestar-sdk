import { CouponCode, VoucherCode } from '../src/entities'
import { DiscountService } from '../src/services/DiscountService'

describe('DiscountService', () => {
  it('redeems coupon and voucher with remaining update', async () => {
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
    const discountRepository = {
      getCouponCodeWithLock: jest.fn().mockResolvedValue({ id: 'cc-1', remaining: 5 }),
      redeemCoupon: jest.fn().mockResolvedValue({ id: 'coupon-1' }),
      getVoucherCodeWithLock: jest.fn().mockResolvedValue({ id: 'vc-1', remaining: 2 }),
      redeemVoucher: jest.fn().mockResolvedValue({ id: 'voucher-1' }),
    } as any

    const service = new DiscountService(dataSource, discountRepository)
    const coupon = await service.redeemCoupon('app-1', 'member-1', 'WELCOME')
    const voucher = await service.redeemVoucher('member-1', 'HAPPY')

    expect(coupon.id).toBe('coupon-1')
    expect(voucher.id).toBe('voucher-1')
    expect(saved.length).toBe(2)
    expect(manager.getRepository).toHaveBeenNthCalledWith(1, CouponCode)
    expect(manager.getRepository).toHaveBeenNthCalledWith(2, VoucherCode)
  })
})
