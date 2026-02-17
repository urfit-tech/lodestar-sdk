import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('package_section', { schema: 'public' })
export class PackageSectionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'subtitle', nullable: false })
  subtitle!: unknown

  @Column('text', { name: 'description', nullable: false })
  description!: unknown

  @Column('boolean', { name: 'block', nullable: false })
  block!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown

  @Column('uuid', { name: 'package_id', nullable: false })
  packageId!: unknown
}
