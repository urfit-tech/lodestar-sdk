import { Knex } from 'knex'

export function createUserRepo(db: Knex) {
  return {
    async getById(userId: string) {
      const user = await db('user').select(
        'id', 'email', 'username', 'name', 'passhash', 'metadata', 'role', 'picture_url', 'description', 'org_id', 'refresh_token', 'phone',
      ).where('id', userId).first()
      if (!user) return null
      const user_permissions = await db('user_permission').select('permission_id').where('user_id', userId)
      return { ...user, user_permissions }
    },

    async getProviderOptions(userId: string) {
      return db('user_oauth').select('provider', 'options').where('user_id', userId)
    },

    async getPossibleUsers(orgId: string, username?: string | null, email?: string | null) {
      let q = db('user').select(
        'id', 'org_id', 'email', 'username', 'name', 'passhash', 'picture_url', 'description', 'refresh_token', 'role', 'phone',
      ).where('org_id', orgId)
      if (email) q = q.andWhere('email', 'ilike', email)
      if (username) q = q.andWhere('username', username)
      const rows = await q
      const result = await Promise.all(
        rows.map(async (u) => {
          const user_permissions = await db('user_permission').select('permission_id').where('user_id', u.id)
          return { ...u, user_permissions }
        }),
      )
      return result
    },

    async registerUser(data: {
      org_id: string
      role: string
      id: string
      username: string
      passhash?: string | null
      email: string
      name: string
      picture_url?: string | null
    }) {
      await db('user').insert(data)
      return this.getById(data.id)
    },

    async updateUser(userId: string, updated: Record<string, any>) {
      const set: Record<string, any> = {}
      const allowed = ['email', 'name', 'username', 'picture_url', 'description', 'passhash', 'refresh_token']
      allowed.forEach((k) => {
        if (updated[k] !== undefined) set[k] = updated[k]
      })
      if (Object.keys(set).length === 0) return { affected_rows: 0 }
      const count = await db('user').where('id', userId).update(set)
      return { affected_rows: count }
    },

    async upsertUserOauth(userId: string, provider: string, providerUserId: string, options?: any) {
      await db('user_oauth')
        .insert({ user_id: userId, provider, provider_user_id: providerUserId, options: options ?? {} })
        .onConflict(['user_id', 'provider'])
        .merge({ provider_user_id: providerUserId, options: options ?? {} })
      return { affected_rows: 1 }
    },
  }
}

export type UserRepo = ReturnType<typeof createUserRepo>
