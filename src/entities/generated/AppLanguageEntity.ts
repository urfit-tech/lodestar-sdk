import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('app_language', { schema: 'public' })
export class AppLanguageEntity {
  @PrimaryColumn('uuid', { name: 'id', nullable: false })
  id!: unknown

  @Column('text', { name: 'app_id', nullable: false })
  appId!: unknown

  @Column('text', { name: 'language', nullable: false })
  language!: unknown

  @Column('jsonb', { name: 'data', nullable: false })
  data!: unknown
}
