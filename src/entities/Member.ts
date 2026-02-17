import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from 'typeorm'
import { App } from './App'
import { Coupon } from './Coupon'
import { MemberOauth } from './MemberOauth'
import { OrderLog } from './OrderLog'
import { Voucher } from './Voucher'

@Index('member_app_id_email_key', ['appId', 'email'], { unique: true })
@Index('member_app_id_username_key', ['appId', 'username'], { unique: true })
@Index('User_pkey', ['id'], { unique: true })
@Entity('member', { schema: 'public' })
export class Member {
  @PrimaryColumn('text')
  id!: string

  @Column('text', { name: 'app_id' })
  appId!: string

  @Column('text', { name: 'name', default: () => "'未命名使用者'" })
  name!: string

  @Column('text', { name: 'email' })
  email!: string

  @Column('text', { name: 'username' })
  username!: string

  @Column('text', { name: 'passhash', nullable: true })
  passhash!: string | null

  @Column('text', { name: 'role' })
  role!: string

  @Column('text', { name: 'picture_url', nullable: true })
  pictureUrl!: string | null

  @Column('jsonb', { name: 'metadata', default: () => 'jsonb_build_object()' })
  metadata!: Record<string, unknown>

  @Column('boolean', { name: 'is_business', default: () => 'false' })
  isBusiness!: boolean

  @Column('uuid', { name: 'refresh_token', default: () => 'gen_random_uuid()' })
  refreshToken!: string

  @ManyToOne(() => App, (app) => app.members, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'app_id', referencedColumnName: 'id' }])
  app!: App

  @OneToMany(() => MemberOauth, (oauth) => oauth.member)
  memberOauths!: MemberOauth[]

  @OneToMany(() => OrderLog, (orderLog) => orderLog.member)
  orderLogs!: OrderLog[]

  @OneToMany(() => Coupon, (coupon) => coupon.member)
  coupons!: Coupon[]

  @OneToMany(() => Voucher, (voucher) => voucher.member)
  vouchers!: Voucher[]
}
