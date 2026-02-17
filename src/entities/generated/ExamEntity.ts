import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('exam', { schema: 'public' })
export class ExamEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('numeric', { name: 'point', nullable: false })
  point!: unknown

  @Column('numeric', { name: 'passing_score', nullable: false })
  passingScore!: unknown

  @Column('uuid', { name: 'applicable_plan_id', nullable: true })
  applicablePlanId!: unknown

  @Column('text', { name: 'examinable_unit', nullable: true })
  examinableUnit!: unknown

  @Column('numeric', { name: 'examinable_amount', nullable: true })
  examinableAmount!: unknown

  @Column('timestamp with time zone', { name: 'examinable_started_at', nullable: true })
  examinableStartedAt!: unknown

  @Column('timestamp with time zone', { name: 'examinable_ended_at', nullable: true })
  examinableEndedAt!: unknown

  @Column('text', { name: 'time_limit_unit', nullable: true })
  timeLimitUnit!: unknown

  @Column('numeric', { name: 'time_limit_amount', nullable: true })
  timeLimitAmount!: unknown

  @Column('boolean', { name: 'is_available_to_retry', nullable: false })
  isAvailableToRetry!: unknown

  @Column('boolean', { name: 'is_available_to_go_back', nullable: false })
  isAvailableToGoBack!: unknown

  @Column('boolean', { name: 'is_available_announce_score', nullable: false })
  isAvailableAnnounceScore!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
