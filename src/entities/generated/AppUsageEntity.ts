import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_usage', { schema: 'public' })
export class AppUsageEntity {
  @PrimaryColumn('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @PrimaryColumn('text', { name: 'date_hour', nullable: false })
  dateHour!: unknown

  @Column('numeric', { name: 'video_duration', nullable: false })
  videoDuration!: unknown

  @Column('numeric', { name: 'watched_seconds', nullable: false })
  watchedSeconds!: unknown
}
