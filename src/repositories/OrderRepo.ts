import { Knex } from 'knex'

export function createOrderRepo(db: Knex) {
  return {
    async getById(orderId: string) {
      const order = await db('order_log').select('*').where('id', orderId).first()
      if (!order) return null
      const [member, payment_logs, order_products, order_discounts] = await Promise.all([
        db('member').select('id', 'name', 'email', 'username').where('id', order.member_id).first().then((m) => m ? {
          ...m,
          app: db('app').select('id', 'name', 'title', 'symbol').where('id', m.app_id).first(),
          member_cards: db('member_card').select('card_info', 'card_secret').where('member_id', m.id),
          member_phones: db('member_phone').select('phone').where('member_id', m.id),
        } : null),
        db('payment_log').select('no', 'status', 'paid_at', 'options', 'gateway', 'method', 'price').where('order_id', orderId),
        db('order_product').select('id', 'name', 'description', 'price', 'started_at', 'ended_at', 'product_id', 'currency_id', 'options').where('order_id', orderId).then((ops) => Promise.all(ops.map(async (op) => ({
          ...op,
          product: await db('product').select('type', 'target').where('id', op.product_id).first(),
        })))),
        db('order_discount').select('target', 'name', 'description', 'price', 'type', 'options').where('order_id', orderId),
      ])
      const memberWithApp = member && (await member.app) ? { ...member, app: await member.app } : member
      return {
        ...order,
        member: memberWithApp,
        payment_logs: payment_logs || [],
        payment_logs_aggregate: { aggregate: { count: (payment_logs || []).length } },
        order_products: order_products || [],
        order_discounts: order_discounts || [],
      }
    },

    async getOrderProduct(orderProductId: string) {
      const op = await db('order_product')
        .select('order_product.*', 'product.id as product_id', 'product.type as product_type', 'product.target as product_target')
        .leftJoin('product', 'order_product.product_id', 'product.id')
        .where('order_product.id', orderProductId)
        .first()
      if (!op) return null
      const order_log = await db('order_log').select('*').where('id', op.order_id).first()
      if (!order_log) return null
      const member = await db('member').select('id', 'name', 'email', 'username').where('id', order_log.member_id).first()
      const app = member ? await db('app').select('id', 'name', 'title', 'symbol').where('id', member.app_id).first() : null
      return {
        ...op,
        product: { id: op.product_id, type: op.product_type, target: op.product_target },
        order_log: {
          ...order_log,
          member: member ? { ...member, app } : null,
        },
      }
    },

    async getOrderProductToCharge(orderProductId: string) {
      const op = await db('order_product')
        .select('order_product.*', 'product.id as product_id', 'product.type as product_type', 'product.target as product_target')
        .leftJoin('product', 'order_product.product_id', 'product.id')
        .where('order_product.id', orderProductId)
        .first()
      if (!op) return null
      const order_log = await db('order_log').select('*').where('id', op.order_id).first()
      if (!order_log) return null
      const member = await db('member').select('id', 'email', 'app_id').where('id', order_log.member_id).first()
      const app = member ? await db('app').select('id', 'name').where('id', member.app_id).first() : null
      const member_cards = member ? await db('member_card').select('card_info', 'card_secret').where('member_id', member.id) : []
      return {
        ...op,
        product: { id: op.product_id, type: op.product_type, target: op.product_target },
        order_log: {
          ...order_log,
          member: member ? { ...member, app, member_cards } : null,
        },
      }
    },

    async getSubscribedOrderProducts(limit?: number) {
      let q = db('order_product')
        .select('id')
        .where('auto_renewed', true)
        .where('ended_at', '<', db.fn.now())
        .where('delivered_at', '<', db.fn.now())
      if (limit) q = q.limit(limit)
      return q
    },

    async getOrderLogToRenew(condition: Record<string, any>, limit?: number) {
      let q = db('order_log').select('id', 'status').where(condition).orderBy('created_at', 'desc')
      if (limit) q = q.limit(limit)
      return q
    },

    async getOrderLogAndOrderProducts(orderId: string) {
      const order_log = await db('order_log').select('id', 'status').where('id', orderId)
      const order_products = await db('order_product').select('id', 'product_id').where('order_id', orderId)
      return { order_log, order_products }
    },

    async getOrderLogData(orderId: string) {
      const order_log = await db('order_log').select('id').where('id', orderId).first()
      if (!order_log) return { order_log_by_pk: null, order_product: [], order_discount: [] }
      const member = await db('member').select('name', 'email', 'picture_url').where('id', (order_log as any).member_id).first()
      const app = member ? await db('app').select('id', 'name').where('id', (member as any).app_id).first() : null
      const order_product = await db('order_product')
        .select('id', 'name', 'price', 'product_id', 'description', 'started_at', 'ended_at', 'auto_renewed', 'options', 'delivered_at')
        .where('order_id', orderId)
      const product_owner = await Promise.all(order_product.map((op) => db('product_owner').select('member_id').where('product_id', op.product_id).first()))
      const order_product_with_product = await Promise.all(order_product.map(async (op, i) => ({
        ...op,
        product: await db('product').select('id', 'type', 'target').where('id', op.product_id).first().then((p) => p ? { ...p, product_owner: product_owner[i] ? [{ member_id: (product_owner[i] as any).member_id }] : [] } : null),
      })))
      const order_discount = await db('order_discount').select('target', 'name', 'description', 'price', 'type', 'options').where('order_id', orderId)
      return {
        order_log_by_pk: order_log ? { ...order_log, member: member ? { ...member, app } : null } : null,
        order_product: order_product_with_product,
        order_discount,
      }
    },

    async getOrders(args: { memberId?: string; appId?: string; orderIdRegex?: string; orderBy?: any; limit?: number }) {
      let q = db('order_log').select('order_log.id', 'order_log.created_at', 'order_log.updated_at', 'order_log.invoice_options', 'order_log.shipping', 'order_log.status')
        .join('member', 'member.id', 'order_log.member_id')
      if (args.memberId) q = q.where('order_log.member_id', args.memberId)
      if (args.appId) q = q.where('member.app_id', args.appId)
      if (args.orderIdRegex) q = q.where('order_log.id', 'similar to', args.orderIdRegex)
      if (args.orderBy) {
        const [col, dir] = Object.entries(args.orderBy)[0] || []
        if (col) q = q.orderBy(`order_log.${col}`, (dir as string) || 'asc')
      }
      if (args.limit) q = q.limit(args.limit)
      const rows = await q
      const result = await Promise.all(rows.map(async (r) => {
        const member = await db('member').select('id', 'email', 'name').where('id', (r as any).member_id).first()
        const payment_logs = await db('payment_log').select('no', 'status').where('order_id', (r as any).id)
        const order_products = await db('order_product').select('id', 'name', 'description', 'price').where('order_id', (r as any).id)
        const order_discounts = await db('order_discount').select('name', 'description', 'price').where('order_id', (r as any).id)
        return { ...r, member, payment_logs, order_products, order_discounts }
      }))
      return result
    },

    async getByRegex(orderIdRegex: string, orderBy?: any[], limit?: number) {
      let q = db('order_log').select('id', 'created_at', 'updated_at', 'invoice_options', 'shipping', 'status').where('id', 'similar to', orderIdRegex)
      if (orderBy?.length) {
        for (const o of orderBy) {
          const [col, dir] = Object.entries(o)[0] || []
          if (col) q = q.orderBy(col, (dir as string) || 'asc')
        }
      }
      if (limit) q = q.limit(limit)
      const rows = await q
      return rows.map((r) => ({
        ...r,
        payment_logs: [], // load separately if needed
      }))
    },

    async getAppIdByOrderId(orderId: string) {
      const order = await db('order_log').select('member_id').where('id', orderId).first()
      if (!order) return null
      const member = await db('member').select('app_id').where('id', (order as any).member_id).first()
      return (member as any)?.app_id ?? null
    },

    async getActivationDataInfo(orderId: string) {
      const order = await db('order_log').select('id', 'app_id').where('id', orderId).first()
      if (!order) return null
      const member = await db('member').select('id', 'name', 'email').where('id', (order as any).member_id).first()
      const order_products = await db('order_product').select('id', 'product_id', 'name', 'started_at', 'ended_at', 'auto_renewed').where('order_id', orderId)
      return { ...order, member, order_products }
    },

    async insertOrder(object: Record<string, any>) {
      const { order_products, order_discounts, ...orderLog } = object
      const [inserted] = await db('order_log').insert(orderLog).returning('*')
      if (order_products?.length) await db('order_product').insert(order_products.map((op: any) => ({ ...op, order_id: inserted.id })))
      if (order_discounts?.length) await db('order_discount').insert(order_discounts.map((od: any) => ({ ...od, order_id: inserted.id })))
      return this.getById(inserted.id)
    },

    async updateOrderProduct(orderProductId: string, updated: Record<string, any>) {
      const count = await db('order_product').where('id', orderProductId).update(updated)
      return { affected_rows: count }
    },

    async updateOrderLog(orderId: string, updated: Record<string, any>) {
      await db('order_log').where('id', orderId).update(updated)
      return this.getById(orderId)
    },

    async renewOrderProduct(prevOrderProductId: string, orderProduct: Record<string, any>) {
      const prev = await db('order_product').where('id', prevOrderProductId).first()
      if (!prev) throw new Error('order product not found')
      const [inserted] = await db('order_product').insert({ ...orderProduct, order_id: (prev as any).order_id }).returning(['id', 'order_id'])
      const order_log = await db('order_log').select('invoice_issued_at').where('id', (inserted as any).order_id).first()
      await db('order_product').where('id', prevOrderProductId).update({ auto_renewed: false })
      return {
        insert_order_product_one: inserted,
        update_order_product: { affected_rows: 1 },
        order_log,
      }
    },

    async deleteOrderLog(orderId: string) {
      await db('order_product').where('order_id', orderId).delete()
      await db('order_discount').where('order_id', orderId).delete()
      await db('order_log').where('id', orderId).delete()
      return { id: orderId }
    },

    async insertOrderProducts(orderProductInputs: Record<string, any>[]) {
      const inserted = await db('order_product').insert(orderProductInputs).returning('*')
      return { returning: inserted }
    },
  }
}

export type OrderRepo = ReturnType<typeof createOrderRepo>
