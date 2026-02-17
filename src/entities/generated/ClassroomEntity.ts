import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('classroom', { schema: 'public' })
export class ClassroomEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('uuid', { name: 'campus_id', nullable: true })
  campusId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('integer', { name: 'capacity', nullable: false })
  capacity!: unknown

  @Column('text', { name: 'system_name', nullable: true })
  systemName!: unknown

  @Column('boolean', { name: 'is_active', nullable: false })
  isActive!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
