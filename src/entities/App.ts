import { Column, Entity, Index, OneToMany, PrimaryColumn } from 'typeorm'
import { AppSetting } from './AppSetting'
import { Member } from './Member'

@Index('App_pkey', ['id'], { unique: true })
@Index('app_symbol_key', ['symbol'], { unique: true })
@Entity('app', { schema: 'public' })
export class App {
  @PrimaryColumn('text')
  id!: string

  @Column('text', { name: 'name', nullable: true })
  name!: string | null

  @Column('text', { name: 'title', nullable: true })
  title!: string | null

  @Column('text', { name: 'description', nullable: true })
  description!: string | null

  @Column('text', { name: 'symbol' })
  symbol!: string

  @Column('text', { name: 'org_id', nullable: true })
  orgId!: string | null

  @OneToMany(() => AppSetting, (appSetting) => appSetting.app)
  appSettings!: AppSetting[]

  @OneToMany(() => Member, (member) => member.app)
  members!: Member[]
}
