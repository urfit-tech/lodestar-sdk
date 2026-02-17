import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('token', { schema: 'public' })
export class TokenEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('numeric', { name: 'price', nullable: false })
  price!: unknown

  @Column('text', { name: 'currency_id', nullable: false })
  currencyId!: unknown

  @Column('boolean', { name: 'is_deliverable', nullable: false })
  isDeliverable!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'abstract', nullable: true })
  abstract!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'tag', nullable: true })
  tag!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('text', { name: 'plan', nullable: true })
  plan!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown

  @Column('integer', { name: 'views', nullable: false })
  views!: unknown

  @Column('integer', { name: 'clicks', nullable: false })
  clicks!: unknown
}
