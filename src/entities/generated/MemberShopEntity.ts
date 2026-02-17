import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_shop', { schema: 'public' })
export class MemberShopEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('jsonb', { name: 'shipping_methods', nullable: true })
  shippingMethods!: unknown

  @Column('timestamp with time zone', { name: 'published_at', nullable: true })
  publishedAt!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown
}
