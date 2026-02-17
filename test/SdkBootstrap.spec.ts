import { DataSource } from 'typeorm'
import { createLodestarDataSource } from '../src/data-source'
import { createLodestarSDK, LodestarSDK } from '../src/sdk'

describe('SDK bootstrap', () => {
  it('creates typeorm data source', () => {
    const ds = createLodestarDataSource({
      url: 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
      logging: false,
    })
    expect(ds).toBeInstanceOf(DataSource)
  })

  it('creates sdk instance and lifecycle methods', async () => {
    const sdk = createLodestarSDK({
      url: 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
      jwtSecret: 'secret',
    })
    expect(sdk).toBeInstanceOf(LodestarSDK)
    expect(sdk.orderService).toBeDefined()
    expect(sdk.authService).toBeDefined()
  })
})
