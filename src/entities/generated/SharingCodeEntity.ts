import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('sharing_code', { schema: 'public' })
export class SharingCodeEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'path', nullable: false })
  path!: unknown

  @Column('text', { name: 'code', nullable: false })
  code!: unknown

  @Column('text', { name: 'note', nullable: true })
  note!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
