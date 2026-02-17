import fs from 'node:fs'
import path from 'node:path'
import { Client } from 'pg'

const run = async () => {
  const url = process.env.POSTGRES_URL
  if (!url) {
    throw new Error('POSTGRES_URL is required')
  }

  const seedPath = path.resolve(__dirname, '..', 'seeds', '01-core-seed.sql')
  const seedSql = fs.readFileSync(seedPath, 'utf-8')

  const client = new Client({ connectionString: url })
  await client.connect()
  try {
    await client.query(seedSql)
    console.log(`seed completed from ${seedPath}`)
  } finally {
    await client.end()
  }
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
