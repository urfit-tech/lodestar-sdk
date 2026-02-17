import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('media', { schema: 'public' })
export class MediaEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'resource_url', nullable: false })
  resourceUrl!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('integer', { name: 'size', nullable: false })
  size!: unknown

  @Column('jsonb', { name: 'metadata', nullable: false })
  metadata!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
