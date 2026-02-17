import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('bundle_item', { schema: 'public' })
export class BundleItemEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'bundle_id', nullable: false })
  bundleId!: unknown

  @Column('text', { name: 'class', nullable: false })
  class!: unknown

  @Column('jsonb', { name: 'target', nullable: false })
  target!: unknown
}
