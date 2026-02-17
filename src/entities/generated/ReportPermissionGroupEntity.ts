import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('report_permission_group', { schema: 'public' })
export class ReportPermissionGroupEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'report_id', nullable: false })
  reportId!: unknown

  @Column('uuid', { name: 'permission_group_id', nullable: false })
  permissionGroupId!: unknown

  @Column('text', { name: 'editor_id', nullable: false })
  editorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown
}
