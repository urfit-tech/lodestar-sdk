import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('merchandise_tag', { schema: 'public' })
export class MerchandiseTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: false })
  merchandiseId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
