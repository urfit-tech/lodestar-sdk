import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post_tag', { schema: 'public' })
export class PostTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'post_id', nullable: false })
  postId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
