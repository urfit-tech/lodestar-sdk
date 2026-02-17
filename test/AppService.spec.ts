import { AppService } from '../src/services/AppService'

describe('AppService', () => {
  it('returns app and settings', async () => {
    const appRepository = {
      getAppById: jest.fn().mockResolvedValue({ id: 'app-sdk' }),
      getAppSettingsMap: jest.fn().mockResolvedValue({ a: '1' }),
    } as any
    const service = new AppService(appRepository)

    await expect(service.getApp('app-sdk')).resolves.toEqual({ id: 'app-sdk' })
    await expect(service.getAppSettings('app-sdk')).resolves.toEqual({ a: '1' })
  })
})
