import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('notification', { schema: 'public' })
export class NotificationEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'read_at', nullable: true })
  readAt!: unknown

  @Column('text', { name: 'reference_url', nullable: true })
  referenceUrl!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('text', { name: 'extra', nullable: true })
  extra!: unknown

  @Column('text', { name: 'target_member_id', nullable: false })
  targetMemberId!: unknown

  @Column('text', { name: 'source_member_id', nullable: false })
  sourceMemberId!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('text', { name: 'avatar', nullable: true })
  avatar!: unknown
}
