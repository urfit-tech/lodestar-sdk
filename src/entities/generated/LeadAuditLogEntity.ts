import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('lead_audit_log', { schema: 'public' })
export class LeadAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'executor', nullable: false })
  executor!: unknown

  @Column('text', { name: 'target', nullable: false })
  target!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'old', nullable: true })
  old!: unknown

  @Column('text', { name: 'new', nullable: true })
  new!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
