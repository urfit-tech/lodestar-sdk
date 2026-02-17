import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('creator_category', { schema: 'public' })
export class CreatorCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'creator_id', nullable: false })
  creatorId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
