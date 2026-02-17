import { createLodestarSDK } from '../src'

async function main() {
  const appId = process.env.APP_ID || 'app-sdk'
  const memberId = process.env.MEMBER_ID || `member-sdk-example-${Date.now()}`
  const username = `sdk-user-${Date.now()}`
  const email = `${username}@example.com`

  const sdk = createLodestarSDK({
    url: process.env.POSTGRES_URL || 'postgresql://<develop_user>:<develop_password>@<develop_db_host>:5432/<develop_db_name>',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  })
  await sdk.initialize()

  await sdk.authService.registerMember({
    id: memberId,
    appId,
    role: 'general-member',
    username,
    email,
    name: 'SDK User',
    passwordHash: 'hashed-password',
    oauths: [
      {
        provider: 'google',
        providerUserId: 'google-user-id',
      },
    ],
  })

  const loginResult = await sdk.authService.login({
    appId,
    usernameOrEmail: username,
    passwordHash: 'hashed-password',
  })

  console.log({
    memberId: loginResult.memberId,
    refreshToken: loginResult.refreshToken,
    accessTokenPreview: loginResult.accessToken.slice(0, 16),
  })

  await sdk.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
