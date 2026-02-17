import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_ebook_toc_progress', { schema: 'public' })
export class ProgramContentEbookTocProgressEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_content_ebook_toc_id', nullable: false })
  programContentEbookTocId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('numeric', { name: 'latest_progress', nullable: false })
  latestProgress!: unknown

  @Column('timestamp with time zone', { name: 'finished_at', nullable: true })
  finishedAt!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
