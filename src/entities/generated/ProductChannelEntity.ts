import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('product_channel', { schema: 'public' })
export class ProductChannelEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'product_id', nullable: false })
  productId!: unknown

  @Column('uuid', { name: 'channel_id', nullable: false })
  channelId!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'channel_sku', nullable: true })
  channelSku!: unknown
}
