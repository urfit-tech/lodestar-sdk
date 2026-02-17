import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('appointment_schedule', { schema: 'public' })
export class AppointmentScheduleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'appointment_plan_id', nullable: false })
  appointmentPlanId!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: false })
  startedAt!: unknown

  @Column('text', { name: 'interval_type', nullable: true })
  intervalType!: unknown

  @Column('integer', { name: 'interval_amount', nullable: true })
  intervalAmount!: unknown

  @Column('jsonb', { name: 'excludes', nullable: false })
  excludes!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
