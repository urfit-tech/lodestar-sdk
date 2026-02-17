export type PaymentModelType = 'perpetual' | 'subscription' | 'groupBuying'

export interface CreateOrderProductInput {
  id: string
  productId: string
  name: string
  description?: string | null
  price: number
  startedAt?: Date | null
  endedAt?: Date | null
  autoRenewed?: boolean
  options?: Record<string, unknown> | null
}

export interface CreateOrderDiscountInput {
  name: string
  description?: string | null
  price: number
  type: string
  target: string
  options?: Record<string, unknown> | null
}

export interface CreateOrderPaymentInput {
  no: string
  gateway: string
  method: string
  price: number
  paymentDueAt?: Date | null
  customNo?: string | null
  invoiceOptions?: Record<string, unknown> | null
  options?: Record<string, unknown> | null
}

export interface CreateOrderInput {
  orderId: string
  memberId: string
  appId: string
  paymentModel?: Record<string, unknown> | null
  invoiceOptions?: Record<string, unknown> | null
  shipping?: Record<string, unknown> | null
  options?: Record<string, unknown> | null
  status?: string
  customId?: string | null
  expiredAt?: Date | null
  orderProducts: CreateOrderProductInput[]
  orderDiscounts?: CreateOrderDiscountInput[]
  payments?: CreateOrderPaymentInput[]
}
