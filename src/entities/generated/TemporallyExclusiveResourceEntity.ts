import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('temporally_exclusive_resource', { schema: 'public' })
export class TemporallyExclusiveResourceEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'target', nullable: false })
  target!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
