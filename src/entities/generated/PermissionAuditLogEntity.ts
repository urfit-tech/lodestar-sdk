import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('permission_audit_log', { schema: 'public' })
export class PermissionAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'target', nullable: false })
  target!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('jsonb', { name: 'old', nullable: false })
  old!: unknown

  @Column('jsonb', { name: 'new', nullable: false })
  new!: unknown
}
