import { createLodestarSDK } from '../src'

async function main() {
  const appId = process.env.APP_ID || 'app-sdk'
  const memberId = process.env.MEMBER_ID || 'member-sdk'
  const productId = process.env.PRODUCT_ID || 'ProgramPlan_00000000-0000-0000-0000-000000000001'
  const orderId = process.env.ORDER_ID || `ORDER_GET_${Date.now()}`
  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })
  await sdk.initialize()

  await sdk.orderService.createOrder({
    orderId,
    memberId,
    appId,
    paymentModel: { type: 'perpetual', gateway: 'manual', method: 'cash' },
    invoiceOptions: { name: 'SDK User', email: 'sdk-user@example.com' },
    orderProducts: [{ id: 'b31d0bd4-4583-4c56-a95d-0bff7d3638c5', productId, name: 'Program Plan', price: 900 }],
  })

  const order = await sdk.orderService.getOrderById(orderId)
  console.log({
    orderId: order.id,
    status: order.status,
    products: order.orderProducts?.length || 0,
    discounts: order.orderDiscounts?.length || 0,
    payments: order.paymentLogs?.length || 0,
  })

  await sdk.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
