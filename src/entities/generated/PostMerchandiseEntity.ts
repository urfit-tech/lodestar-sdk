import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post_merchandise', { schema: 'public' })
export class PostMerchandiseEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'post_id', nullable: false })
  postId!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: false })
  merchandiseId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
