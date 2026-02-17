import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('estimator', { schema: 'public' })
export class EstimatorEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'source_url', nullable: false })
  sourceUrl!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
