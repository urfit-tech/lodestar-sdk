import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_admin', { schema: 'public' })
export class AppAdminEntity {
  @PrimaryColumn('text', { name: 'host', nullable: false })
  host!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('integer', { name: 'position', nullable: true })
  position!: unknown

  @Column('text', { name: 'api_host', nullable: true })
  apiHost!: unknown
}
