import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('permission', { schema: 'public' })
export class PermissionEntity {
  @PrimaryColumn('text', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'group', nullable: false })
  group!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
