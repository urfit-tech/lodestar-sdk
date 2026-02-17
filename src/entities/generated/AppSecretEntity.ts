import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_secret', { schema: 'public' })
export class AppSecretEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'key', nullable: false })
  key!: unknown

  @Column('text', { name: 'value', nullable: false })
  value!: unknown
}
