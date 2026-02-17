import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('physical_space', { schema: 'public' })
export class PhysicalSpaceEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('numeric', { name: 'capacity_amount', nullable: false })
  capacityAmount!: unknown

  @Column('text', { name: 'capacity_type', nullable: false })
  capacityType!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('jsonb', { name: 'metadata', nullable: true })
  metadata!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
