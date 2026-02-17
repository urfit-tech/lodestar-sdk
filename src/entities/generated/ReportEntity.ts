import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('report', { schema: 'public' })
export class ReportEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'type', nullable: true })
  type!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
