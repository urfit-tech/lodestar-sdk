import { createLodestarSDK } from '../src'

async function main() {
  const appId = process.env.APP_ID || 'app-sdk'
  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })
  await sdk.initialize()

  const app = await sdk.appService.getApp(appId)
  console.log({
    id: app.id,
    name: app.name,
    title: app.title,
    symbol: app.symbol,
  })

  await sdk.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
