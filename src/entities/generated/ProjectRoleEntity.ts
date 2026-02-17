import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project_role', { schema: 'public' })
export class ProjectRoleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'project_id', nullable: false })
  projectId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'identity_id', nullable: false })
  identityId!: unknown

  @Column('text', { name: 'rejected_reason', nullable: true })
  rejectedReason!: unknown

  @Column('timestamp with time zone', { name: 'rejected_at', nullable: true })
  rejectedAt!: unknown

  @Column('boolean', { name: 'has_sended_marked_notification', nullable: false })
  hasSendedMarkedNotification!: unknown

  @Column('timestamp with time zone', { name: 'agreed_at', nullable: true })
  agreedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('text', { name: 'marked_notification_status', nullable: false })
  markedNotificationStatus!: unknown
}
