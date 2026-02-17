import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('setting', { schema: 'public' })
export class SettingEntity {
  @PrimaryColumn('text', { name: 'key', nullable: false })
  key!: unknown

  @Column('text', { name: 'type', nullable: false })
  type!: unknown

  @Column('jsonb', { name: 'options', nullable: true })
  options!: unknown

  @Column('boolean', { name: 'is_protected', nullable: false })
  isProtected!: unknown

  @Column('boolean', { name: 'is_required', nullable: false })
  isRequired!: unknown

  @Column('text', { name: 'module_id', nullable: true })
  moduleId!: unknown

  @Column('boolean', { name: 'is_secret', nullable: false })
  isSecret!: unknown

  @Column('text', { name: 'description', nullable: true })
  description!: unknown
}
