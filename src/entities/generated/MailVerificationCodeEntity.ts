import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('mail_verification_code', { schema: 'public' })
export class MailVerificationCodeEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'code', nullable: false })
  code!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'email', nullable: false })
  email!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'expired_at', nullable: false })
  expiredAt!: unknown
}
