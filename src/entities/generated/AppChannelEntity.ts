import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_channel', { schema: 'public' })
export class AppChannelEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'name', nullable: false })
  name!: unknown

  @Column('text', { name: 'code', nullable: true })
  code!: unknown
}
