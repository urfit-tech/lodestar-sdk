import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('identity', { schema: 'public' })
export class IdentityEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('integer', { name: 'position', nullable: false })
  position!: unknown
}
