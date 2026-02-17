import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('post_role', { schema: 'public' })
export class PostRoleEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'post_id', nullable: false })
  postId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
