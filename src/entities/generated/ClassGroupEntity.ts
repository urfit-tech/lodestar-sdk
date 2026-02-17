import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('class_group', { schema: 'public' })
export class ClassGroupEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('uuid', { name: 'campus_id', nullable: true })
  campusId!: unknown

  @Column('text', { name: 'language', nullable: false })
  language!: unknown

  @Column('integer', { name: 'min_students', nullable: false })
  minStudents!: unknown

  @Column('integer', { name: 'max_students', nullable: false })
  maxStudents!: unknown

  @Column('jsonb', { name: 'materials', nullable: true })
  materials!: unknown

  @Column('text', { name: 'status', nullable: false })
  status!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown

  @Column('timestamp with time zone', { name: 'deleted_at', nullable: true })
  deletedAt!: unknown
}
