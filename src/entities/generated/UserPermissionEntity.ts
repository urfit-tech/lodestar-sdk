import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('user_permission', { schema: 'public' })
export class UserPermissionEntity {
  @Column('text', { name: 'user_id', nullable: false })
  userId!: unknown

  @Column('text', { name: 'permission_id', nullable: false })
  permissionId!: unknown

  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
