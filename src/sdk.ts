import { DataSource } from 'typeorm'
import { createLodestarDataSource, LodestarSdkDataSourceOptions } from './data-source'
import { AppRepository } from './repositories/AppRepository'
import { DiscountRepository } from './repositories/DiscountRepository'
import { MemberRepository } from './repositories/MemberRepository'
import { InvoiceRepository } from './repositories/InvoiceRepository'
import { OrderRepository } from './repositories/OrderRepository'
import { PaymentRepository } from './repositories/PaymentRepository'
import { AppService } from './services/AppService'
import { AuthService } from './services/AuthService'
import { DiscountService } from './services/DiscountService'
import { OrderService } from './services/OrderService'
import { PaymentService } from './services/PaymentService'
import { ProgramService } from './services/ProgramService'
import { PodcastService } from './services/PodcastService'
import { ActivityService } from './services/ActivityService'
import { AppointmentService } from './services/AppointmentService'
import { TriggerService } from './services/TriggerService'

export interface LodestarSDKOptions extends LodestarSdkDataSourceOptions {
  jwtSecret: string
}

export class LodestarSDK {
  public readonly appService: AppService
  public readonly authService: AuthService
  public readonly orderService: OrderService
  public readonly paymentService: PaymentService
  public readonly discountService: DiscountService
  public readonly programService: ProgramService
  public readonly podcastService: PodcastService
  public readonly activityService: ActivityService
  public readonly appointmentService: AppointmentService
  public readonly triggerService: TriggerService

  private readonly appRepository: AppRepository
  private readonly memberRepository: MemberRepository
  private readonly orderRepository: OrderRepository
  private readonly paymentRepository: PaymentRepository
  private readonly discountRepository: DiscountRepository
  private readonly invoiceRepository: InvoiceRepository

  constructor(
    public readonly dataSource: DataSource,
    options: { jwtSecret: string },
  ) {
    this.appRepository = new AppRepository(this.dataSource)
    this.memberRepository = new MemberRepository(this.dataSource)
    this.orderRepository = new OrderRepository(this.dataSource)
    this.paymentRepository = new PaymentRepository(this.dataSource)
    this.discountRepository = new DiscountRepository(this.dataSource)
    this.invoiceRepository = new InvoiceRepository(this.dataSource)

    this.appService = new AppService(this.appRepository)
    this.authService = new AuthService(this.dataSource, this.memberRepository, options.jwtSecret)
    this.orderService = new OrderService(this.dataSource, this.orderRepository, this.paymentRepository)
    this.paymentService = new PaymentService(this.dataSource, this.paymentRepository, this.invoiceRepository)
    this.discountService = new DiscountService(this.dataSource, this.discountRepository)
    this.programService = new ProgramService(this.dataSource)
    this.podcastService = new PodcastService(this.dataSource)
    this.activityService = new ActivityService(this.dataSource)
    this.appointmentService = new AppointmentService(this.dataSource)
    this.triggerService = new TriggerService(this.dataSource)
  }

  async initialize(): Promise<void> {
    if (!this.dataSource.isInitialized) {
      await this.dataSource.initialize()
    }
  }

  async destroy(): Promise<void> {
    if (this.dataSource.isInitialized) {
      await this.dataSource.destroy()
    }
  }
}

export const createLodestarSDK = (options: LodestarSDKOptions): LodestarSDK => {
  const dataSource = createLodestarDataSource({
    url: options.url,
    logging: options.logging,
    ssl: options.ssl,
  })
  return new LodestarSDK(dataSource, { jwtSecret: options.jwtSecret })
}
