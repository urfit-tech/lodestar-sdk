import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('activity', { schema: 'public' })
export class ActivityEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('boolean', { name: 'is_participants_visible', nullable: false })
  isParticipantsVisible!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('text', { name: 'organizer_id', nullable: false })
  organizerId!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown

  @Column('jsonb', { name: 'support_locales', nullable: true })
  supportLocales!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('boolean', { name: 'is_private', nullable: false })
  isPrivate!: unknown
}
