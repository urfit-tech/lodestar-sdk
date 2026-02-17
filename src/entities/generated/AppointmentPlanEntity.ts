import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('appointment_plan', { schema: 'public' })
export class AppointmentPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('numeric', { name: 'duration', nullable: false })
  duration!: unknown

  @Column('numeric', { name: 'price', nullable: false })
  price!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'creator_id', nullable: true })
  creatorId!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'phone', nullable: true })
  phone!: unknown

  @Column('jsonb', { name: 'support_locales', nullable: true })
  supportLocales!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown

  @Column('boolean', { name: 'is_private', nullable: false })
  isPrivate!: unknown

  @Column('numeric', { name: 'reservation_amount', nullable: false })
  reservationAmount!: unknown

  @Column('text', { name: 'reservation_type', nullable: true })
  reservationType!: unknown

  @Column('integer', { name: 'capacity', nullable: false })
  capacity!: unknown

  @Column('text', { name: 'meet_generation_method', nullable: false })
  meetGenerationMethod!: unknown

  @Column('text', { name: 'default_meet_gateway', nullable: false })
  defaultMeetGateway!: unknown

  @Column('integer', { name: 'reschedule_amount', nullable: false })
  rescheduleAmount!: unknown

  @Column('text', { name: 'reschedule_type', nullable: true })
  rescheduleType!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'app_id', nullable: true })
  appId!: unknown

  @Column('text', { name: 'meeting_link_url', nullable: true })
  meetingLinkUrl!: unknown
}
