import { createLodestarSDK } from '../src'

async function main() {
  const appId = process.env.APP_ID || 'app-sdk'
  const memberId = process.env.MEMBER_ID || 'member-sdk'
  const productId = process.env.PRODUCT_ID || 'ProgramPlan_00000000-0000-0000-0000-000000000001'
  const orderId = process.env.ORDER_ID || `ORDER_EXAMPLE_${Date.now()}`

  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })
  await sdk.initialize()

  const order = await sdk.orderService.createOrder({
    orderId,
    memberId,
    appId,
    paymentModel: { type: 'perpetual', gateway: 'manual', method: 'cash' },
    invoiceOptions: { name: 'SDK User', email: 'sdk-user@example.com' },
    orderProducts: [
      {
        id: 'a31d0bd4-4583-4c56-a95d-0bff7d3638c5',
        productId,
        name: 'Program Plan',
        price: 1200,
      },
    ],
    orderDiscounts: [
      {
        name: 'Coupon',
        price: 100,
        type: 'Coupon',
        target: 'coupon-id',
      },
    ],
    payments: [
      {
        no: `${orderId}0`,
        gateway: 'manual',
        method: 'cash',
        price: 1100,
      },
    ],
  })

  console.log('created order:', order?.id)
  await sdk.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
