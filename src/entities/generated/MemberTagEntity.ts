import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('member_tag', { schema: 'public' })
export class MemberTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
