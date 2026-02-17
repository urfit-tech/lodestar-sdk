import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('bundle', { schema: 'public' })
export class BundleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('numeric', { name: 'salePrice', nullable: false })
  salePrice!: unknown

  @Column('numeric', { name: 'listPrice', nullable: false })
  listPrice!: unknown

  @Column('timestamp with time zone', { name: 'started_at', nullable: true })
  startedAt!: unknown

  @Column('timestamp with time zone', { name: 'ended_at', nullable: true })
  endedAt!: unknown

  @Column('timestamp with time zone', { name: 'sold_at', nullable: true })
  soldAt!: unknown

  @Column('integer', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'period_type', nullable: true })
  periodType!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown
}
