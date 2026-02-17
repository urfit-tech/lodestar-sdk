import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('package', { schema: 'public' })
export class PackageEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('jsonb', { name: 'elements', nullable: false })
  elements!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
