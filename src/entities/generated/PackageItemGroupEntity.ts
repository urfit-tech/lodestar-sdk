import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('package_item_group', { schema: 'public' })
export class PackageItemGroupEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'subtitle', nullable: false })
  subtitle!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('uuid', { name: 'package_section_id', nullable: false })
  packageSectionId!: unknown

  @Column('boolean', { name: 'with_filter', nullable: false })
  withFilter!: unknown
}
