import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_ebook_highlight', { schema: 'public' })
export class ProgramContentEbookHighlightEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'epub_cfi', nullable: false })
  epubCfi!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('text', { name: 'member_id', nullable: false })
  memberId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'highlight_content', nullable: true })
  highlightContent!: unknown

  @Column('text', { name: 'chapter', nullable: false })
  chapter!: unknown

  @Column('text', { name: 'color', nullable: false })
  color!: unknown

  @Column('text', { name: 'annotation', nullable: true })
  annotation!: unknown

  @Column('numeric', { name: 'percentage', nullable: true })
  percentage!: unknown
}
