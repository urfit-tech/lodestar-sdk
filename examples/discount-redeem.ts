import { createLodestarSDK } from '../src'

async function main() {
  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })
  await sdk.initialize()

  const appId = process.env.APP_ID || 'app-sdk'
  const memberId = process.env.MEMBER_ID || 'member-sdk'
  const couponCode = process.env.COUPON_CODE || 'WELCOME100'
  const voucherCode = process.env.VOUCHER_CODE || 'NEWYEAR'

  const coupon = await sdk.discountService.redeemCoupon(appId, memberId, couponCode)
  const voucher = await sdk.discountService.redeemVoucher(memberId, voucherCode)

  console.log({
    couponId: coupon.id,
    voucherId: voucher.id,
  })

  await sdk.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
