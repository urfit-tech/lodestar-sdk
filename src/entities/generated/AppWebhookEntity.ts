import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_webhook', { schema: 'public' })
export class AppWebhookEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'event', nullable: false })
  event!: unknown

  @Column('text', { name: 'url', nullable: false })
  url!: unknown

  @Column('boolean', { name: 'enabled', nullable: false })
  enabled!: unknown
}
