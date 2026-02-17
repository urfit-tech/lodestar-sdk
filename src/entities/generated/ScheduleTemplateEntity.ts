import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('schedule_template', { schema: 'public' })
export class ScheduleTemplateEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'language', nullable: false })
  language!: unknown

  @Column('text', { name: 'rrule', nullable: true })
  rrule!: unknown

  @Column('jsonb', { name: 'course_rows', nullable: false })
  courseRows!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
