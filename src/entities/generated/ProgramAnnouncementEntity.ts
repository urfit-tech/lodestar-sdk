import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_announcement', { schema: 'public' })
export class ProgramAnnouncementEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown
}
