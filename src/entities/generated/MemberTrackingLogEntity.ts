import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_tracking_log', { schema: 'public' })
export class MemberTrackingLogEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'source', nullable: true })
  source!: unknown

  @Column('text', { name: 'medium', nullable: true })
  medium!: unknown

  @Column('text', { name: 'landing', nullable: true })
  landing!: unknown

  @Column('text', { name: 'referrer', nullable: true })
  referrer!: unknown

  @Column('text', { name: 'campaign', nullable: true })
  campaign!: unknown

  @Column('text', { name: 'content', nullable: true })
  content!: unknown

  @Column('text', { name: 'brand', nullable: true })
  brand!: unknown

  @Column('text', { name: 'adgroup', nullable: true })
  adgroup!: unknown

  @Column('text', { name: 'adname', nullable: true })
  adname!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'source_platform', nullable: true })
  sourcePlatform!: unknown
}
