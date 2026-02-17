import { Knex } from 'knex'

/** Simple condition for member query - map common Hasura-style to Knex */
function applyMemberCondition(q: Knex.QueryBuilder, condition: Record<string, any>) {
  if (condition.app_id?._eq) q.where('member.app_id', condition.app_id._eq)
  if (condition.id?._eq) q.where('member.id', condition.id._eq)
  if (condition.refresh_token?._eq) q.where('member.refresh_token', condition.refresh_token._eq)
  if (condition.email?._ilike) q.where('member.email', 'ilike', condition.email._ilike)
  if (condition.username?._eq) q.where('member.username', condition.username._eq)
  if (condition._or) {
    q.andWhere((b) => {
      condition._or.forEach((or: Record<string, any>) => {
        b.orWhere((w) => {
          if (or.email?._ilike) w.where('member.email', 'ilike', or.email._ilike)
          if (or.username?._eq) w.where('member.username', or.username._eq)
        })
      })
    })
  }
  if (condition.metadata?._contains) q.whereRaw('member.metadata @> ?', [JSON.stringify(condition.metadata._contains)])
  return q
}

export function createMemberRepo(db: Knex) {
  return {
    async getById(memberId: string) {
      const member = await db('member')
        .select(
          'id', 'email', 'username', 'name', 'passhash', 'metadata', 'role', 'picture_url', 'description', 'app_id', 'refresh_token', 'is_business',
        )
        .where('id', memberId)
        .first()
      if (!member) return null
      const [cards, phones, permissions] = await Promise.all([
        db('member_card').select('card_info', 'card_secret').where('member_id', memberId),
        db('member_phone').select('phone').where('member_id', memberId),
        db('member_permission').select('permission_id').where('member_id', memberId),
      ])
      return {
        ...member,
        member_cards: cards,
        member_phones: phones,
        member_permissions: permissions,
      }
    },

    async getByRefreshToken(refreshToken: string) {
      const rows = await db('member')
        .select('id', 'app_id', 'name', 'username', 'email', 'picture_url', 'role')
        .where('refresh_token', refreshToken)
      return rows
    },

    async getListByAppId(appId: string) {
      const members = await db('member')
        .select('id', 'email', 'username', 'name', 'passhash', 'role', 'picture_url', 'description', 'app_id')
        .where('app_id', appId)
      const withCards = await Promise.all(
        members.map(async (m) => {
          const member_cards = await db('member_card').select('card_info', 'card_secret').where('member_id', m.id)
          return { ...m, member_cards }
        }),
      )
      return withCards
    },

    async getByCondition(condition: Record<string, any>) {
      let q = db('member')
        .select(
          'member.id', 'member.app_id', 'member.email', 'member.username', 'member.name', 'member.passhash', 'member.picture_url', 'member.description', 'member.refresh_token', 'member.role', 'member.is_business',
        )
        .where(condition.app_id?._eq ? { 'member.app_id': condition.app_id._eq } : {})
      q = applyMemberCondition(q, condition)
      const rows = await q
      const result = await Promise.all(
        rows.map(async (m) => {
          const [member_phones, member_permissions, app] = await Promise.all([
            db('member_phone').select('phone').where('member_id', m.id),
            db('member_permission').select('permission_id').where('member_id', m.id),
            db('app').select('org_id').where('id', m.app_id).first(),
          ])
          return { ...m, member_phones, member_permissions, app: app ? { org_id: app.org_id } : null }
        }),
      )
      return result
    },

    async getPossibleMembers(appId: string, username?: string | null, email?: string | null) {
      let q = db('member').select(
        'member.id', 'member.app_id', 'member.email', 'member.username', 'member.name', 'member.passhash', 'member.picture_url', 'member.description', 'member.refresh_token', 'member.role', 'member.is_business',
      ).where('member.app_id', appId)
      if (email) q = q.andWhere('member.email', 'ilike', email)
      if (username) q = q.andWhere('member.username', username)
      const rows = await q
      const result = await Promise.all(
        rows.map(async (m) => {
          const [member_phones, member_permissions, app] = await Promise.all([
            db('member_phone').select('phone').where('member_id', m.id),
            db('member_permission').select('permission_id').where('member_id', m.id),
            db('app').select('org_id').where('id', m.app_id).first(),
          ])
          return { ...m, member_phones, member_permissions, app: app ? { org_id: app.org_id } : null }
        }),
      )
      return result
    },

    async getDevices(memberId: string) {
      return db('member_device')
        .select('member_id', 'fingerprint_id', 'type', 'logined_at', 'last_login_at', 'ip_address', 'os_name', 'browser', 'is_login')
        .where('member_id', memberId)
    },

    async getEarliestDevice(memberId: string) {
      const row = await db('member_device').select('id').where('member_id', memberId).orderBy('logined_at', 'asc').first()
      return row ? [row] : []
    },

    async getProviderOptions(memberId: string) {
      return db('member_oauth').select('provider', 'options').where('member_id', memberId)
    },

    async getPhone(memberId: string) {
      const member = await db('member').select('id', 'metadata').where('id', memberId).first()
      if (!member) return null
      const member_phones = await db('member_phone').select('phone').where('member_id', memberId)
      return { ...member, member_phones }
    },

    async getByIdWithOrg(memberId: string) {
      const member = await this.getById(memberId)
      if (!member) return null
      const app = await db('app').select('org_id').where('id', member.app_id).first()
      return { ...member, app: app ? { org_id: app.org_id } : null }
    },

    async registerMember(data: {
      app_id: string
      role: string
      id: string
      username: string
      passhash?: string | null
      email: string
      name: string
      picture_url?: string | null
      is_business: boolean
      member_oauths?: { provider: string; provider_user_id: string; options?: any }[]
      member_tracking_logs?: any[]
    }) {
      const { member_oauths, member_tracking_logs, ...memberRow } = data as any
      await db.transaction(async (trx) => {
        await trx('member').insert({
          app_id: memberRow.app_id,
          role: memberRow.role,
          id: memberRow.id,
          username: memberRow.username,
          passhash: memberRow.passhash ?? null,
          email: memberRow.email,
          name: memberRow.name,
          picture_url: memberRow.picture_url ?? null,
          is_business: memberRow.is_business ?? false,
        })
        if (member_oauths?.length) {
          for (const o of member_oauths) {
            await trx('member_oauth').insert({
              member_id: memberRow.id,
              provider: o.provider,
              provider_user_id: o.provider_user_id,
              options: o.options ?? {},
            }).onConflict(['member_id', 'provider']).merge(['provider_user_id'])
          }
        }
        if (member_tracking_logs?.length) {
          await trx('member_tracking_log').insert(member_tracking_logs.map((l: any) => ({ ...l, member_id: memberRow.id })))
        }
      })
      return this.getById(data.id)
    },

    async updateMember(memberId: string, updated: Record<string, any>) {
      const set: Record<string, any> = {}
      const allowed = ['email', 'name', 'username', 'picture_url', 'description', 'passhash', 'refresh_token', 'logined_at', 'verified_emails']
      allowed.forEach((k) => {
        if (updated[k] !== undefined) set[k] = updated[k]
      })
      if (Object.keys(set).length === 0) return { affected_rows: 0 }
      const count = await db('member').where('id', memberId).update(set)
      return { affected_rows: count }
    },

    async upsertMemberOauth(memberId: string, provider: string, providerUserId: string, options?: any) {
      const count = await db('member_oauth')
        .insert({ member_id: memberId, provider, provider_user_id: providerUserId, options: options ?? {} })
        .onConflict(['member_id', 'provider'])
        .merge({ provider_user_id: providerUserId, options: options ?? {} })
      return { affected_rows: 1 }
    },

    async insertMemberDevice(object: Record<string, any>) {
      const row = await db('member_device').insert(object).returning(['member_id', 'fingerprint_id']).first()
      return row
    },

    async upsertMemberDevice(objects: Record<string, any>[]) {
      const columns = ['member_id', 'fingerprint_id', 'options', 'logined_at', 'is_login', 'browser', 'os_name', 'type', 'last_login_at', 'ip_address']
      for (const obj of objects) {
        const row = Object.fromEntries(columns.filter((c) => obj[c] !== undefined).map((c) => [c, obj[c]]))
        await db('member_device').insert(row).onConflict(['member_id', 'fingerprint_id']).merge(
          ['options', 'logined_at', 'is_login', 'browser', 'os_name', 'type', 'last_login_at', 'ip_address'].filter((c) => row[c] !== undefined),
        )
      }
      const returning = objects.map((o) => ({ member_id: o.member_id, fingerprint_id: o.fingerprint_id, logined_at: o.logined_at, options: o.options, is_login: o.is_login }))
      return { affected_rows: objects.length, returning }
    },

    async updateLoginStatus(fingerPrintId: string, memberId: string, isLogin: boolean) {
      const count = await db('member_device').where({ fingerprint_id: fingerPrintId, member_id: memberId }).update({ is_login: isLogin })
      return { affected_rows: count }
    },

    async updateLoginedAt(memberId: string, loginedAt: Date | null) {
      const count = await db('member').where('id', memberId).update({ logined_at: loginedAt })
      return { affected_rows: count }
    },

    async insertMemberCard(data: { member_id: string; card_identifier?: string; card_holder?: any; card_info?: any; card_secret?: any }) {
      await db('member_card').insert(data).onConflict(['member_id', 'card_identifier']).merge(['card_holder', 'card_info', 'card_secret'])
      const row = await db('member_card').where({ member_id: data.member_id, card_identifier: data.card_identifier }).first()
      return { returning: row ? [{ id: row.id }] : [] }
    },

    async getNotes(condition: Record<string, any>, limit?: number) {
      let q = db('member_note').select('member_note.id', 'member_note.status', 'member_note.metadata', 'member_note.note').where(condition).orderBy('member_note.created_at', 'desc')
      if (limit) q = q.limit(limit)
      const rows = await q
      return rows.map((r) => ({ ...r, member: { id: r.id, name: null, app_id: null } }))
    },

    async insertMemberNote(data: Record<string, any>) {
      const [row] = await db('member_note').insert(data).returning('id')
      return { id: row?.id }
    },

    async updateMemberNote(memberNoteId: string, data: Record<string, any>) {
      await db('member_note').where('id', memberNoteId).update(data)
      return { id: memberNoteId }
    },

    async getSignupProperty(appId: string) {
      return db('signup_property')
        .select('id', 'property_id', 'is_required')
        .where('app_id', appId)
        .join('property', 'property.id', 'signup_property.property_id')
        .where('property.is_business', false)
    },

    async getMemberProperty(propertyList: string[], memberId: string) {
      return db('member_property').select('id', 'value').whereIn('property_id', propertyList).where('member_id', memberId)
    },

    async getMembersByEmails(memberEmails: string[], appId: string) {
      return db('member')
        .select('id', 'email', 'username', 'name', 'star', 'created_at')
        .where('app_id', appId)
        .whereIn('email', memberEmails)
    },

    async getMemberIdByLineId(appId: string, lineUserId: string) {
      const rows = await db('member').select('id').where('app_id', appId).where('line_user_id', lineUserId)
      return rows
    },

    async getMemberMetadata(appId: string, memberId: string, lineNonce?: any) {
      let q = db('member').select('id', 'metadata').where('app_id', appId)
      if (lineNonce) q = q.orWhereRaw('metadata @> ?', [JSON.stringify({ lineNonce })])
      if (memberId) q = q.orWhere('id', memberId)
      return q
    },
  }
}

export type MemberRepo = ReturnType<typeof createMemberRepo>
