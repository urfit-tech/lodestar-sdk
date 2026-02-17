import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_plan', { schema: 'public' })
export class AppPlanEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('numeric', { name: 'video_duration', nullable: false })
  videoDuration!: unknown

  @Column('numeric', { name: 'watched_seconds', nullable: false })
  watchedSeconds!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown
}
