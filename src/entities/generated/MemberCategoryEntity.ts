import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_category', { schema: 'public' })
export class MemberCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
