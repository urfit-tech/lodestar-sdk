import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('podcast', { schema: 'public' })
export class PodcastEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'instructor_id', nullable: false })
  instructorId!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
