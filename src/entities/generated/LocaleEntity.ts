import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('locale', { schema: 'public' })
export class LocaleEntity {
  @PrimaryColumn('text', { name: 'key', nullable: false })
  key!: unknown

  @Column('text', { name: 'zh', nullable: false })
  zh!: unknown

  @Column('text', { name: 'zh_cn', nullable: false })
  zhCn!: unknown

  @Column('text', { name: 'en', nullable: false })
  en!: unknown

  @Column('text', { name: 'vi', nullable: false })
  vi!: unknown

  @Column('text', { name: 'zh_acsi', nullable: false })
  zhAcsi!: unknown
}
