import { AppRepository } from '../repositories/AppRepository'
import { DomainError } from '../errors/DomainError'

export class AppService {
  constructor(private readonly appRepository: AppRepository) {}

  async getApp(appId: string) {
    const app = await this.appRepository.getAppById(appId)
    if (!app) {
      throw new DomainError('E_APP_NOT_FOUND', `app not found: ${appId}`)
    }
    return app
  }

  async getAppSettings(appId: string): Promise<Record<string, string>> {
    return this.appRepository.getAppSettingsMap(appId)
  }
}
