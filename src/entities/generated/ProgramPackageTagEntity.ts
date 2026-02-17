import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_package_tag', { schema: 'public' })
export class ProgramPackageTagEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_package_id', nullable: false })
  programPackageId!: unknown

  @Column('text', { name: 'tag_name', nullable: false })
  tagName!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
