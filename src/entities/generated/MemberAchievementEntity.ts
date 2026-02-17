import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_achievement', { schema: 'public' })
export class MemberAchievementEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'achievement_id', nullable: false })
  achievementId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
