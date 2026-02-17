import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('service', { schema: 'public' })
export class ServiceEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'gateway', nullable: false })
  gateway!: unknown

  @Column('text', { name: 'catalog', nullable: false })
  catalog!: unknown

  @Column('jsonb', { name: 'options', nullable: false })
  options!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown
}
