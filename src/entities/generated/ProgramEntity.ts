import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program', { schema: 'public' })
export class ProgramEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('boolean', { name: 'is_subscription', nullable: false })
  isSubscription!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('numeric', { name: 'list_price', nullable: true })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown

  @Column('boolean', { name: 'in_advance', nullable: false })
  inAdvance!: unknown

  @Column('text', { name: 'cover_video_url', nullable: true })
  coverVideoUrl!: unknown

  @Column('boolean', { name: 'is_sold_out', nullable: true })
  isSoldOut!: unknown

  @Column('jsonb', { name: 'support_locales', nullable: true })
  supportLocales!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('boolean', { name: 'is_private', nullable: false })
  isPrivate!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('boolean', { name: 'is_issues_open', nullable: false })
  isIssuesOpen!: unknown

  @Column('boolean', { name: 'is_countdown_timer_visible', nullable: false })
  isCountdownTimerVisible!: unknown

  @Column('boolean', { name: 'is_introduction_section_visible', nullable: false })
  isIntroductionSectionVisible!: unknown

  @Column('jsonb', { name: 'meta_tag', nullable: true })
  metaTag!: unknown

  @Column('boolean', { name: 'is_enrolled_count_visible', nullable: false })
  isEnrolledCountVisible!: unknown

  @Column('text', { name: 'cover_mobile_url', nullable: true })
  coverMobileUrl!: unknown

  @Column('text', { name: 'cover_thumbnail_url', nullable: true })
  coverThumbnailUrl!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('numeric', { name: 'views', nullable: false })
  views!: unknown

  @Column('boolean', { name: 'display_header', nullable: false })
  displayHeader!: unknown

  @Column('boolean', { name: 'display_footer', nullable: false })
  displayFooter!: unknown

  @Column('text', { name: 'cover_type', nullable: false })
  coverType!: unknown

  @Column('text', { name: 'mobile_cover_type', nullable: false })
  mobileCoverType!: unknown

  @Column('uuid', { name: 'activated_layout_template_config_id', nullable: true })
  activatedLayoutTemplateConfigId!: unknown

  @Column('text', { name: 'label', nullable: true })
  label!: unknown

  @Column('text', { name: 'label_color_type', nullable: true })
  labelColorType!: unknown
}
