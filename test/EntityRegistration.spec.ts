import { CoreEntities } from '../src/entities'
import { createLodestarDataSource } from '../src/data-source'

describe('Entity registration', () => {
  it('registers all entities from schema generation + core entities', () => {
    expect(CoreEntities.length).toBeGreaterThanOrEqual(260)
  })

  it('creates datasource with all entities loaded', () => {
    const dataSource = createLodestarDataSource({
      url: 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
      logging: false,
    })
    expect(dataSource.options.entities).toBeDefined()
    expect(Array.isArray(dataSource.options.entities)).toBe(true)
    expect((dataSource.options.entities as unknown[]).length).toBeGreaterThanOrEqual(260)
  })
})
