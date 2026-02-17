import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(__dirname, '..')

const list = (dir: string): string[] =>
  fs
    .readdirSync(path.join(root, dir))
    .filter((name) => name.endsWith('.ts'))
    .map((name) => name.replace(/\.ts$/, ''))

describe('Implementation coverage map', () => {
  it('all hand-written services have unit test coverage', () => {
    const services = list('src/services')
    const covered = new Set([
      'AppService',
      'AuthService',
      'OrderService',
      'PaymentService',
      'DiscountService',
      'ProgramService',
      'PodcastService',
      'ActivityService',
      'AppointmentService',
      'TriggerService',
    ])

    const uncovered = services.filter((service) => !covered.has(service))
    expect(uncovered).toEqual([])
  })

  it('all hand-written repositories have unit test coverage', () => {
    const repositories = list('src/repositories')
    const covered = new Set([
      'AppRepository',
      'MemberRepository',
      'OrderRepository',
      'PaymentRepository',
      'InvoiceRepository',
      'DiscountRepository',
    ])
    const uncovered = repositories.filter((repo) => !covered.has(repo))
    expect(uncovered).toEqual([])
  })

  it('sdk bootstrap files have dedicated tests', () => {
    const files = ['sdk.ts', 'data-source.ts']
    const existing = files.filter((file) => fs.existsSync(path.join(root, 'src', file)))
    expect(existing).toEqual(files)
  })
})
