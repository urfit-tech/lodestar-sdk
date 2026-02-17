import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('announcement_page', { schema: 'public' })
export class AnnouncementPageEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('uuid', { name: 'announcement_id', nullable: false })
  announcementId!: unknown

  @Column('text', { name: 'path', nullable: false })
  path!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: false })
  updatedAt!: unknown
}
