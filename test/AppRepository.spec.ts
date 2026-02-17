import { AppRepository } from '../src/repositories/AppRepository'

describe('AppRepository', () => {
  it('maps app settings to key value object', async () => {
    const dataSource = {
      manager: {
        getRepository: jest.fn().mockImplementation(() => ({
          find: jest.fn().mockResolvedValue([
            { key: 'tracking.fb_conversion_api.access_token', value: 'token' },
            { key: 'tracking.fb_conversion_api.pixel_id', value: 'pixel' },
          ]),
        })),
      },
    } as any

    const repo = new AppRepository(dataSource)
    const result = await repo.getAppSettingsMap('app-1')

    expect(result['tracking.fb_conversion_api.access_token']).toBe('token')
    expect(result['tracking.fb_conversion_api.pixel_id']).toBe('pixel')
  })
})
