import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_rating', { schema: 'public' })
export class MemberRatingEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'manager_id', nullable: false })
  managerId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('numeric', { name: 'rating', nullable: false })
  rating!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
