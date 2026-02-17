import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('role', { schema: 'public' })
export class RoleEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
