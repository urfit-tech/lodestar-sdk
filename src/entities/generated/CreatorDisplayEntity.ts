import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('creator_display', { schema: 'public' })
export class CreatorDisplayEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'block_id', nullable: false })
  blockId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
