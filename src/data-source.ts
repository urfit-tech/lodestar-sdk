import 'reflect-metadata'
import { DataSource, DataSourceOptions } from 'typeorm'
import { CoreEntities } from './entities'

export interface LodestarSdkDataSourceOptions {
  url: string
  logging?: boolean
  ssl?: boolean
}

export const createLodestarDataSource = (options: LodestarSdkDataSourceOptions): DataSource => {
  const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    url: options.url,
    logging: options.logging ?? false,
    ssl: options.ssl ? { rejectUnauthorized: false } : false,
    entities: CoreEntities,
    synchronize: false,
  }

  return new DataSource(dataSourceOptions)
}
