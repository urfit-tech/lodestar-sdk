import { Knex } from 'knex'

export function createAppRepo(db: Knex) {
  return {
    async getById(appId: string) {
      const rows = await db('app')
        .select('app.symbol', 'app_setting.key', 'app_setting.value')
        .leftJoin('app_setting', 'app_setting.app_id', '=', 'app.id')
        .where('app.id', appId)
      if (rows.length === 0) return null
      const settings = rows.reduce((acc: Record<string, string>, row: any) => {
        acc[row.key] = row.value
        return acc
      }, {})
      return { id: appId, symbol: rows[0].symbol, org_id: (await this.getOrgId(appId)) ?? undefined, app_settings: Object.entries(settings).map(([key, value]) => ({ key, value })) }
    },

    async getOrgId(appId: string) {
      const row = await db('app').select('org_id').where('id', appId).first()
      return row?.org_id ?? null
    },

    async getModules(appId: string) {
      const rows = await db('app_module').select('module_id').where('app_id', appId)
      return rows.map((r) => r.module_id)
    },

    async getSettings(appId: string): Promise<Record<string, string>> {
      const rows = await db('app_setting').select('key', 'value').where('app_id', appId)
      return rows.reduce((acc, row) => {
        acc[row.key] = row.value
        return acc
      }, {} as Record<string, string>)
    },

    async getSecrets(appId: string): Promise<Record<string, string>> {
      const rows = await db('app_secret').select('key', 'value').where('app_id', appId)
      return rows.reduce((acc, row) => {
        acc[row.key] = row.value
        return acc
      }, {} as Record<string, string>)
    },

    async getWebhooks(appId: string) {
      const rows = await db('app_webhook').select('event', 'url', 'enabled').where('app_id', appId)
      return rows
    },

    async getHosts(appId: string) {
      const rows = await db('app_host').select('host', 'priority').where('app_id', appId).orderBy('priority', 'asc')
      return rows
    },

    async getHostByAppId(appId: string): Promise<string | null> {
      const row = await db('app_host').select('host').where('app_id', appId).orderBy('priority', 'asc').first()
      return row?.host ?? null
    },

    async getAppsByHost(host: string) {
      const apps = await db('app')
        .select('app.id')
        .join('app_host', 'app_host.app_id', 'app.id')
        .where('app_host.host', host)
      const result = []
      for (const app of apps) {
        const settings = await this.getSettings(app.id)
        const secrets = await this.getSecrets(app.id)
        result.push({
          id: app.id,
          app_settings: Object.entries(settings).map(([key, value]) => ({ key, value })),
          app_secrets: Object.entries(secrets).map(([key, value]) => ({ key, value })),
        })
      }
      return result
    },

    async getOrgAppSettings(orgId: string): Promise<Record<string, string>> {
      const rows = await db('app_setting').select('app_setting.key', 'app_setting.value').join('app', 'app.id', 'app_setting.app_id').where('app.org_id', orgId)
      return rows.reduce((acc, row) => {
        acc[row.key] = row.value
        return acc
      }, {} as Record<string, string>)
    },

    async getOrgAppHosts(orgId: string) {
      const rows = await db('app_host').select('app_host.host', 'app_host.priority').join('app', 'app.id', 'app_host.app_id').where('app.org_id', orgId).orderBy('app_host.priority', 'asc')
      return rows
    },

    async getAppIdByChannelId(channelId: string): Promise<string | null> {
      const row = await db('app_setting').select('app_id').where('key', 'line.channel_id').where('value', channelId).first()
      return row?.app_id ?? null
    },

    async getAppIdByClientId(clientId: string): Promise<string | null> {
      const row = await db('app_setting').select('app_id').where('key', 'auth.service.client_id').where('value', clientId).first()
      return row?.app_id ?? null
    },
  }
}

export type AppRepo = ReturnType<typeof createAppRepo>
