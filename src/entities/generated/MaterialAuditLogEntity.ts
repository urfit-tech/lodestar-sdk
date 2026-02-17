import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('material_audit_log', { schema: 'public' })
export class MaterialAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'target', nullable: false })
  target!: unknown

  @Column('text', { name: 'action', nullable: false })
  action!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
