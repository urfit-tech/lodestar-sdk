import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('gift_plan', { schema: 'public' })
export class GiftPlanEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'title', nullable: false })
  title!: unknown

  @Column('text', { name: 'editor_id', nullable: false })
  editorId!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: true })
  createdAt!: unknown

  @Column('timestamp with time zone', { name: 'updated_at', nullable: true })
  updatedAt!: unknown
}
