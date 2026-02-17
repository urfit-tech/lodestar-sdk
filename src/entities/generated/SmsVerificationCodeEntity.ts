import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('sms_verification_code', { schema: 'public' })
export class SmsVerificationCodeEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'code', nullable: false })
  code!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('timestamp with time zone', { name: 'expired_at', nullable: true })
  expiredAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'phone', nullable: false })
  phone!: unknown
}
