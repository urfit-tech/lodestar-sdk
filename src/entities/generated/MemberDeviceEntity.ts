import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_device', { schema: 'public' })
export class MemberDeviceEntity {
  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'fingerprint_id', nullable: false })
  fingerprintId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'logined_at', nullable: true })
  loginedAt!: unknown

  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'ip_address', nullable: true })
  ipAddress!: unknown

  @Column('text', { name: 'os_name', nullable: true })
  osName!: unknown

  @Column('text', { name: 'browser', nullable: true })
  browser!: unknown

  @Column('boolean', { name: 'is_login', nullable: false })
  isLogin!: unknown

  @Column('timestamp with time zone', { name: 'last_login_at', nullable: true })
  lastLoginAt!: unknown
}
