import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_certificate', { schema: 'public' })
export class MemberCertificateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'number', nullable: false })
  number!: unknown

  @Column('uuid', { name: 'certificate_id', nullable: false })
  certificateId!: unknown

  @Column('jsonb', { name: 'values', nullable: false })
  values!: unknown

  @Column('timestamp with time zone', { name: 'delivered_at', nullable: false })
  deliveredAt!: unknown

  @Column('timestamp with time zone', { name: 'expired_at', nullable: true })
  expiredAt!: unknown
}
