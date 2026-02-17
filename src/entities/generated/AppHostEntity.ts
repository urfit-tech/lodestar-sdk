import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_host', { schema: 'public' })
export class AppHostEntity {
  @PrimaryColumn('text', { name: 'host', nullable: false })
  host!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('integer', { name: 'priority', nullable: false })
  priority!: unknown
}
