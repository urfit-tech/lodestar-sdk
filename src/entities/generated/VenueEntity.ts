import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('venue', { schema: 'public' })
export class VenueEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('integer', { name: 'cols', nullable: false })
  cols!: unknown

  @Column('integer', { name: 'rows', nullable: false })
  rows!: unknown

  @Column('integer', { name: 'seats', nullable: false })
  seats!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
