import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { App } from './App'

@Index('app_setting_app_id_key_key', ['appId', 'key'], { unique: true })
@Entity('app_setting', { schema: 'public' })
export class AppSetting {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column('text', { name: 'app_id' })
  appId!: string

  @Column('text', { name: 'key' })
  key!: string

  @Column('text', { name: 'value' })
  value!: string

  @ManyToOne(() => App, (app) => app.appSettings, { onDelete: 'RESTRICT', onUpdate: 'RESTRICT' })
  @JoinColumn([{ name: 'app_id', referencedColumnName: 'id' }])
  app!: App
}
