import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_announcement_status', { schema: 'public' })
export class MemberAnnouncementStatusEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'announcement_id', nullable: false })
  announcementId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'read_at', nullable: true })
  readAt!: unknown

  @Column('timestamp with time zone', { name: 'remind_at', nullable: true })
  remindAt!: unknown

  @Column('boolean', { name: 'is_dismissed', nullable: false })
  isDismissed!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
