import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_audit_log', { schema: 'public' })
export class MemberAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'action', nullable: false })
  action!: unknown

  @Column('text', { name: 'target', nullable: false })
  target!: unknown

  @Column('timestamp without time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
