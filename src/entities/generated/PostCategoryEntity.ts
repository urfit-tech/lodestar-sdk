import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post_category', { schema: 'public' })
export class PostCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'post_id', nullable: false })
  postId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown
}
