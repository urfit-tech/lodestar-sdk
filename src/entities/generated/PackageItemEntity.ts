import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('package_item', { schema: 'public' })
export class PackageItemEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'program_id', nullable: true })
  programId!: unknown

  @Column('uuid', { name: 'activity_id', nullable: true })
  activityId!: unknown

  @Column('uuid', { name: 'merchandise_id', nullable: true })
  merchandiseId!: unknown

  @Column('uuid', { name: 'package_item_group_id', nullable: false })
  packageItemGroupId!: unknown
}
