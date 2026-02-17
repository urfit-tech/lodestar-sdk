import { DataSource } from 'typeorm'
import { CouponCode, VoucherCode } from '../entities'
import { DomainError } from '../errors/DomainError'
import { DiscountRepository } from '../repositories/DiscountRepository'

export class DiscountService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly discountRepository: DiscountRepository,
  ) {}

  async redeemCoupon(appId: string, memberId: string, couponCode: string) {
    return this.dataSource.transaction(async (manager) => {
      const code = await this.discountRepository.getCouponCodeWithLock(couponCode, appId, manager)
      if (!code) {
        throw new DomainError('E_COUPON_CODE_NOT_FOUND', 'coupon code not found')
      }
      if (code.remaining <= 0) {
        throw new DomainError('E_COUPON_EXHAUSTED', 'coupon code has no remaining quota')
      }
      code.remaining -= 1
      await manager.getRepository(CouponCode).save(code)
      return this.discountRepository.redeemCoupon(memberId, code.id, manager)
    })
  }

  async redeemVoucher(memberId: string, voucherCode: string) {
    return this.dataSource.transaction(async (manager) => {
      const code = await this.discountRepository.getVoucherCodeWithLock(voucherCode, manager)
      if (!code) {
        throw new DomainError('E_VOUCHER_CODE_NOT_FOUND', 'voucher code not found')
      }
      if (code.remaining <= 0) {
        throw new DomainError('E_VOUCHER_EXHAUSTED', 'voucher code has no remaining quota')
      }
      code.remaining -= 1
      await manager.getRepository(VoucherCode).save(code)
      return this.discountRepository.redeemVoucher(memberId, code.id, manager)
    })
  }
}
