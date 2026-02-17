import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('schedule_validity_rule', { schema: 'public' })
export class ScheduleValidityRuleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'language', nullable: false })
  language!: unknown

  @Column('integer', { name: 'class_count', nullable: false })
  classCount!: unknown

  @Column('integer', { name: 'valid_days', nullable: false })
  validDays!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'updated_by', nullable: false })
  updatedBy!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
