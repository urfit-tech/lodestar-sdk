import { App } from './App'
import { AppSetting } from './AppSetting'
import { Coupon } from './Coupon'
import { CouponCode } from './CouponCode'
import { Member } from './Member'
import { MemberOauth } from './MemberOauth'
import { OrderDiscount } from './OrderDiscount'
import { OrderLog } from './OrderLog'
import { OrderProduct } from './OrderProduct'
import { PaymentLog } from './PaymentLog'
import { Product } from './Product'
import { Voucher } from './Voucher'
import { VoucherCode } from './VoucherCode'
import { GeneratedEntities } from './generated'

export const CoreEntities = [
  App,
  AppSetting,
  Coupon,
  CouponCode,
  Member,
  MemberOauth,
  OrderDiscount,
  OrderLog,
  OrderProduct,
  PaymentLog,
  Product,
  Voucher,
  VoucherCode,
  ...GeneratedEntities,
]

export {
  App,
  AppSetting,
  Coupon,
  CouponCode,
  Member,
  MemberOauth,
  OrderDiscount,
  OrderLog,
  OrderProduct,
  PaymentLog,
  Product,
  Voucher,
  VoucherCode,
}
