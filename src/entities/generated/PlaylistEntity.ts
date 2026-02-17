import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('playlist', { schema: 'public' })
export class PlaylistEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown
}
