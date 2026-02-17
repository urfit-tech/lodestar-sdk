import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('search_tag', { schema: 'public' })
export class SearchTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
