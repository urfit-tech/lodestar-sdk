import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_content_ebook_toc', { schema: 'public' })
export class ProgramContentEbookTocEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_content_id', nullable: false })
  programContentId!: unknown

  @Column('text', { name: 'label', nullable: false })
  label!: unknown

  @Column('text', { name: 'href', nullable: false })
  href!: unknown

  @Column('text', { name: 'parent', nullable: true })
  parent!: unknown

  @Column('numeric', { name: 'position', nullable: false })
  position!: unknown
}
