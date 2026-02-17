import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('audit_log', { schema: 'public' })
export class AuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: true })
  memberId!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('text', { name: 'target', nullable: true })
  target!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
