import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('coin_audit_log', { schema: 'public' })
export class CoinAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('jsonb', { name: 'old', nullable: true })
  old!: unknown

  @Column('jsonb', { name: 'new', nullable: true })
  new!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
