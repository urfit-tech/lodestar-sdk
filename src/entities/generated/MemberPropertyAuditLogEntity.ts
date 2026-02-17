import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_property_audit_log', { schema: 'public' })
export class MemberPropertyAuditLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'property_id', nullable: false })
  propertyId!: unknown

  @Column('text', { name: 'old', nullable: true })
  old!: unknown

  @Column('text', { name: 'new', nullable: true })
  new!: unknown

  @Column('timestamp without time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
