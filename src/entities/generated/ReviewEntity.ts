import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('review', { schema: 'public' })
export class ReviewEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'path', nullable: false })
  path!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('numeric', { name: 'score', nullable: false })
  score!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'content', nullable: true })
  content!: unknown

  @Column('text', { name: 'private_content', nullable: true })
  privateContent!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('boolean', { name: 'is_hidden', nullable: true })
  isHidden!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
