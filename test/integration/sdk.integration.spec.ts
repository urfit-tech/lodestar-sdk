import { createLodestarSDK } from '../../src'

const runIntegration = process.env.RUN_INTEGRATION === '1'
const describeIntegration = runIntegration ? describe : describe.skip

describeIntegration('SDK integration with develop postgres', () => {
  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })

  beforeAll(async () => {
    await sdk.initialize()
  })

  afterAll(async () => {
    await sdk.destroy()
  })

  it('runs end-to-end core flows on seeded database', async () => {
    const orderId = `ORDER_IT_${Date.now()}`
    const paymentNo = `${orderId}0`
    const orderProductId = '11111111-1111-1111-1111-111111111111'

    const created = await sdk.orderService.createOrder({
      orderId,
      memberId: 'member-sdk',
      appId: 'app-sdk',
      paymentModel: { type: 'perpetual', gateway: 'manual', method: 'cash' },
      invoiceOptions: { name: 'SDK Member', email: 'sdk-user@example.com' },
      orderProducts: [
        {
          id: orderProductId,
          productId: 'ProgramPlan_00000000-0000-0000-0000-000000000001',
          name: 'Integration Product',
          price: 900,
        },
      ],
      payments: [
        {
          no: paymentNo,
          gateway: 'manual',
          method: 'cash',
          price: 900,
        },
      ],
    })
    expect(created?.id).toBe(orderId)

    const payment = await sdk.paymentService.markPaymentSuccess(paymentNo, { trace: 'integration' })
    expect(payment.status).toBe('SUCCESS')

    const invoice = await sdk.paymentService.issueInvoice(paymentNo, {
      invoiceNumber: 'AB12345678',
      status: 'SUCCESS',
    })
    expect(invoice.invoiceIssuedAt).toBeTruthy()

    const auth = await sdk.authService.login({
      appId: 'app-sdk',
      usernameOrEmail: 'sdk-user',
      passwordHash: 'hashed-password',
    })
    expect(auth.accessToken).toBeTruthy()

    const coupon = await sdk.discountService.redeemCoupon('app-sdk', 'member-sdk', 'WELCOME100')
    expect(coupon.id).toBeTruthy()

    const voucher = await sdk.discountService.redeemVoucher('member-sdk', 'NEWYEAR')
    expect(voucher.id).toBeTruthy()
  })
})
