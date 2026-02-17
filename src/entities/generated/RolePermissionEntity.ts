import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('role_permission', { schema: 'public' })
export class RolePermissionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'role_id', nullable: false })
  roleId!: unknown

  @Column('text', { name: 'permission_id', nullable: false })
  permissionId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
