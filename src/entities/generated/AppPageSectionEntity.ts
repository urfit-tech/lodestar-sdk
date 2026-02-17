import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_page_section', { schema: 'public' })
export class AppPageSectionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('numeric', { name: 'position', nullable: true })
  position!: unknown

  @Column('uuid', { name: 'app_page_id', nullable: false })
  appPageId!: unknown
}
