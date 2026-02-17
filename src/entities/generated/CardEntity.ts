import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('card', { schema: 'public' })
export class CardEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'template', nullable: true })
  template!: unknown

  @Column('text', { name: 'creator_id', nullable: true })
  creatorId!: unknown

  @Column('text', { name: 'sku', nullable: true })
  sku!: unknown

  @Column('timestamp with time zone', { name: 'fixed_start_date', nullable: true })
  fixedStartDate!: unknown

  @Column('text', { name: 'relative_period_type', nullable: true })
  relativePeriodType!: unknown

  @Column('integer', { name: 'relative_period_amount', nullable: true })
  relativePeriodAmount!: unknown

  @Column('text', { name: 'expiry_type', nullable: true })
  expiryType!: unknown

  @Column('timestamp with time zone', { name: 'fixed_end_date', nullable: true })
  fixedEndDate!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown
}
