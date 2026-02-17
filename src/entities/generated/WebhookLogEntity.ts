import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('webhook_log', { schema: 'public' })
export class WebhookLogEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'event', nullable: false })
  event!: unknown

  @Column('text', { name: 'payload', nullable: false })
  payload!: unknown

  @Column('timestamp with time zone', { name: 'created_at', nullable: false })
  createdAt!: unknown

  @Column('text', { name: 'app_id', nullable: true })
  appId!: unknown

  @Column('jsonb', { name: 'detail', nullable: true })
  detail!: unknown
}
