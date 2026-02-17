import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('project', { schema: 'public' })
export class ProjectEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('numeric', { name: 'target_amount', nullable: true })
  targetAmount!: unknown

  @Column('text', { name: 'introduction', nullable: true })
  introduction!: unknown

  @Column('jsonb', { name: 'updates', nullable: true })
  updates!: unknown

  @Column('jsonb', { name: 'comments', nullable: true })
  comments!: unknown

  @Column('jsonb', { name: 'contents', nullable: true })
  contents!: unknown

  @Column('text', { name: 'cover_type', nullable: false })
  coverType!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('timestamp with time zone', { name: 'expired_at', nullable: true })
  expiredAt!: unknown

  @Column('text', { name: 'template', nullable: true })
  template!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('boolean', { name: 'is_participants_visible', nullable: false })
  isParticipantsVisible!: unknown

  @Column('boolean', { name: 'is_countdown_timer_visible', nullable: false })
  isCountdownTimerVisible!: unknown

  @Column('text', { name: 'preview_url', nullable: true })
  previewUrl!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'creator_id', nullable: true })
  creatorId!: unknown

  @Column('text', { name: 'target_unit', nullable: false })
  targetUnit!: unknown

  @Column('text', { name: 'introduction_desktop', nullable: true })
  introductionDesktop!: unknown

  @Column('numeric', { name: 'views', nullable: false })
  views!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown
}
