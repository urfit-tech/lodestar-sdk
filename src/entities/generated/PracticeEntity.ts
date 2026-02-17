import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('practice', { schema: 'public' })
export class PracticeEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('text', { name: 'cover_url', nullable: true })
  coverUrl!: unknown

  @Column('timestamp with time zone', { name: 'reviewed_at', nullable: true })
  reviewedAt!: unknown

  @Column('boolean', { name: 'is_deleted', nullable: false })
  isDeleted!: unknown
}
