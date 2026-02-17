import { DataSource, EntityManager } from 'typeorm'
import { App, AppSetting } from '../entities'

export class AppRepository {
  constructor(private readonly dataSource: DataSource) {}

  private manager(manager?: EntityManager): EntityManager {
    return manager ?? this.dataSource.manager
  }

  async getAppById(appId: string, manager?: EntityManager): Promise<App | null> {
    return this.manager(manager).getRepository(App).findOne({ where: { id: appId } })
  }

  async getAppSettingsMap(appId: string, manager?: EntityManager): Promise<Record<string, string>> {
    const rows = await this.manager(manager).getRepository(AppSetting).find({ where: { appId } })
    return rows.reduce<Record<string, string>>((acc, row) => {
      acc[row.key] = row.value
      return acc
    }, {})
  }
}
