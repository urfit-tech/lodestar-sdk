import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_category', { schema: 'public' })
export class ProgramCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
