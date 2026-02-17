import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('program_package_program', { schema: 'public' })
export class ProgramPackageProgramEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_package_id', nullable: false })
  programPackageId!: unknown

  @Column('uuid', { name: 'program_id', nullable: false })
  programId!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
