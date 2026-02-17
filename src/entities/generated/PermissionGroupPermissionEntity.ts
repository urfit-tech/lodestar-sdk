import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('permission_group_permission', { schema: 'public' })
export class PermissionGroupPermissionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'permission_group_id', nullable: false })
  permissionGroupId!: unknown

  @Column('text', { name: 'permission_id', nullable: false })
  permissionId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
