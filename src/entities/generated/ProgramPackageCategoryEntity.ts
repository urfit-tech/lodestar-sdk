import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_package_category', { schema: 'public' })
export class ProgramPackageCategoryEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_package_id', nullable: false })
  programPackageId!: unknown

  @Column('text', { name: 'category_id', nullable: false })
  categoryId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
