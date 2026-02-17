import { DataSource, EntityManager } from 'typeorm'
import { Coupon, CouponCode, Voucher, VoucherCode } from '../entities'

export class DiscountRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async getCouponCodeWithLock(code: string, appId: string, manager: EntityManager): Promise<CouponCode | null> {
    return manager
      .getRepository(CouponCode)
      .createQueryBuilder('coupon_code')
      .setLock('pessimistic_write')
      .where('coupon_code.code = :code', { code })
      .andWhere('coupon_code.app_id = :appId', { appId })
      .getOne()
  }

  async redeemCoupon(memberId: string, couponCodeId: string, manager: EntityManager): Promise<Coupon> {
    return manager.getRepository(Coupon).save(
      manager.getRepository(Coupon).create({
        memberId,
        couponCodeId,
      }),
    )
  }

  async getVoucherCodeWithLock(code: string, manager: EntityManager): Promise<VoucherCode | null> {
    return manager
      .getRepository(VoucherCode)
      .createQueryBuilder('voucher_code')
      .setLock('pessimistic_write')
      .where('voucher_code.code = :code', { code })
      .getOne()
  }

  async redeemVoucher(memberId: string, voucherCodeId: string, manager: EntityManager): Promise<Voucher> {
    return manager.getRepository(Voucher).save(
      manager.getRepository(Voucher).create({
        memberId,
        voucherCodeId,
      }),
    )
  }
}
