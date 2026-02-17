import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_default_permission', { schema: 'public' })
export class AppDefaultPermissionEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'permission_id', nullable: false })
  permissionId!: unknown
}
