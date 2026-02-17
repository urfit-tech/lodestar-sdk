import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise_spec', { schema: 'public' })
export class MerchandiseSpecEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('numeric', { name: 'list_price', nullable: false })
  listPrice!: unknown

  @Column('numeric', { name: 'sale_price', nullable: true })
  salePrice!: unknown

  @Column('integer', { name: 'quota', nullable: false })
  quota!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: false })
  merchandiseId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown
}
