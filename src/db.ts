import knex, { Knex } from 'knex'

export type LodestarSDKConfig = {
  /** PostgreSQL connection string (e.g. postgres://user:pass@host:5432/db) */
  connection?: string
  /** Or pass an existing Knex instance (e.g. from lodestar-app-backend pg) */
  knex?: Knex
}

export function createKnex(config: LodestarSDKConfig): Knex {
  if (config.knex) {
    return config.knex
  }
  if (!config.connection) {
    throw new Error('LodestarSDK: provide either connection string or knex instance')
  }
  return knex({
    client: 'pg',
    connection: config.connection,
    pool: { min: 0, max: 10 },
  })
}
